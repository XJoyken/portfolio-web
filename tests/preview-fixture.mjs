import { createPreview } from '../scripts/serve.mjs';
import { outputDirectory } from './build-output.mjs';

const preview = createPreview(outputDirectory);

export function previewResponse(path, method = 'GET') {
  return new Promise((resolve) => {
    const response = {
      writeHead(status, headers = {}) {
        this.status = status;
        this.headers = headers;
        return this;
      },
      end(body) {
        resolve({ status: this.status, headers: this.headers, body });
      },
    };
    preview.emit('request', { url: path, method }, response);
  });
}
