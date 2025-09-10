import { handlerRequest } from '../../../lib/handlerRequest';
export function GET(request: Request, { endpoint }: Record<string, string>) {
  console.log('GET:reviews:endpoint', endpoint);
  return handlerRequest(request, endpoint, 'reviews');
}
export function POST(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'reviews');
}
export function PUT(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'reviews');
}
export function DELETE(request: Request, { endpoint }: Record<string, string>) {
  return handlerRequest(request, endpoint, 'reviews');
}
