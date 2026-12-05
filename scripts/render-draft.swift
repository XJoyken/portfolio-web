import AppKit
import CoreGraphics
import CoreText
import PDFKit

struct Block: Decodable {
    let style: String
    let text: String
}
struct Draft: Decodable {
    let title: String
    let subtitle: String
    let date: String?
    let blocks: [Block]
}

let args = CommandLine.arguments
guard args.count == 4 else {
    fatalError("Usage: swift scripts/render-draft.swift INPUT.json OUTPUT.pdf QA_DIR")
}
let input = URL(fileURLWithPath: args[1])
let output = URL(fileURLWithPath: args[2])
let qa = URL(fileURLWithPath: args[3], isDirectory: true)
let draft = try JSONDecoder().decode(Draft.self, from: Data(contentsOf: input))
try FileManager.default.createDirectory(at: qa, withIntermediateDirectories: true)

func color(_ red: CGFloat, _ green: CGFloat, _ blue: CGFloat) -> CGColor {
    CGColor(red: red, green: green, blue: blue, alpha: 1)
}

let accent = color(0.22, 0.29, 0.60)
let ink = color(0.11, 0.14, 0.22)
let secondary = color(0.31, 0.35, 0.44)
let rule = color(0.80, 0.83, 0.90)
var pages = [NSMutableAttributedString(string: "")]

func add(_ text: String, style: String) {
    let font: NSFont
    let tint: CGColor
    let format = NSMutableParagraphStyle()
    format.lineSpacing = 3.7
    format.paragraphSpacing = 9
    switch style {
    case "title":
        font = .systemFont(ofSize: 37, weight: .semibold)
        tint = ink
        format.lineSpacing = 1
        format.paragraphSpacing = 11
    case "subtitle":
        font = .systemFont(ofSize: 12, weight: .medium)
        tint = secondary
        format.paragraphSpacing = 25
    case "heading":
        font = .systemFont(ofSize: 16, weight: .semibold)
        tint = accent
        format.paragraphSpacingBefore = 9
        format.paragraphSpacing = 6
    case "compact":
        font = .systemFont(ofSize: 10.5, weight: .regular)
        tint = ink
        format.lineSpacing = 2.5
        format.paragraphSpacing = 7
    case "code":
        font = .monospacedSystemFont(ofSize: 9.1, weight: .regular)
        tint = ink
        format.lineBreakMode = .byCharWrapping
        format.lineSpacing = 3.15
        format.paragraphSpacing = 4
    default:
        font = .systemFont(ofSize: 11, weight: .regular)
        tint = ink
    }
    pages[pages.count - 1].append(NSAttributedString(string: text + "\n", attributes: [
        .font: font, .foregroundColor: NSColor(cgColor: tint)!, .paragraphStyle: format
    ]))
}

add(draft.title, style: "title")
add(draft.subtitle, style: "subtitle")
for item in draft.blocks {
    if item.style == "page" {
        pages.append(NSMutableAttributedString(string: ""))
    } else {
        add(item.text, style: item.style)
    }
}

func label(_ context: CGContext, _ text: String, x: CGFloat, y: CGFloat, tint: CGColor) {
    let properties: [NSAttributedString.Key: Any] = [
        .font: NSFont.monospacedSystemFont(ofSize: 8.5, weight: .semibold),
        .foregroundColor: NSColor(cgColor: tint)!
    ]
    context.textPosition = CGPoint(x: x, y: y)
    CTLineDraw(CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: properties)), context)
}

var pageBox = CGRect(x: 0, y: 0, width: 595.28, height: 841.89)
guard let context = CGContext(output as CFURL, mediaBox: &pageBox, [
    kCGPDFContextTitle: draft.title, kCGPDFContextCreator: "TSIS portfolio draft renderer"
] as CFDictionary) else { fatalError("Unable to open PDF output") }
let framePath = CGPath(rect: CGRect(x: 56, y: 61, width: pageBox.width - 112, height: 707), transform: nil)
var number = 1
for body in pages {
    let frames = CTFramesetterCreateWithAttributedString(body)
    var offset = 0
    while offset < body.length {
        let frame = CTFramesetterCreateFrame(frames, CFRange(location: offset, length: 0), framePath, nil)
        let occupied = CTFrameGetVisibleStringRange(frame)
        guard occupied.length > 0 else { fatalError("Content did not fit within a PDF page") }
        context.beginPDFPage(nil)
        context.textMatrix = .identity
        context.setStrokeColor(rule)
        context.setLineWidth(0.6)
        context.move(to: CGPoint(x: 56, y: 786))
        context.addLine(to: CGPoint(x: pageBox.width - 56, y: 786))
        context.move(to: CGPoint(x: 56, y: 48))
        context.addLine(to: CGPoint(x: pageBox.width - 56, y: 48))
        context.strokePath()
        label(context, "SOFTWARE ENGINEERING / TSIS 01", x: 56, y: 801, tint: accent)
        label(context, "LOCAL DRAFT / " + (draft.date ?? "2026-12-04"), x: 56, y: 32, tint: secondary)
        label(context, String(format: "%02d", number), x: pageBox.width - 70, y: 32, tint: accent)
        CTFrameDraw(frame, context)
        context.endPDFPage()
        offset = occupied.location + occupied.length
        number += 1
    }
}
context.closePDF()

guard let pdf = PDFDocument(url: output), pdf.pageCount == number - 1 else {
    fatalError("Unable to verify rendered PDF pagination")
}
for index in 0..<pdf.pageCount {
    guard let page = pdf.page(at: index), let string = page.string,
          string.contains("SOFTWARE ENGINEERING"), string.count > 75,
          let tiff = page.thumbnail(of: CGSize(width: 800, height: 1132), for: .mediaBox).tiffRepresentation,
          let bitmap = NSBitmapImageRep(data: tiff),
          let png = bitmap.representation(using: .png, properties: [:]) else {
        fatalError("Page \(index + 1) has no verified text or render")
    }
    let pngName = output.deletingPathExtension().lastPathComponent + String(format: "-%02d.png", index + 1)
    try png.write(to: qa.appendingPathComponent(pngName))
}
print("\(output.lastPathComponent): \(pdf.pageCount) pages rendered and extracted")
