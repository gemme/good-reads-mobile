import { handlerRequest } from '../../../lib/handlerRequest';
export function GET(request: Request, { endpoint }: Record<string, string>) {
  console.log('GET:books:endpoint', endpoint);
  return handlerRequest(request, endpoint, 'books');
}
export function POST(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'books');
}
export function PUT(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'books');
}
export function DELETE(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'books');
}
