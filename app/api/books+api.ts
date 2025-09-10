import { handlerRequest } from '../../lib/handlerRequest';

export function GET(request: Request) {
  console.log('GET:books');
  return handlerRequest(request, '', 'books');
}
