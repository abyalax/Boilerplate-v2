export async function loggingMiddleware({ request }: { request: Request }, next: () => Promise<Response>) {
  const url = new URL(request.url);
  const method = request.method;
  const timestamp = Date.now();

  console.log(`🌐 [${new Date(timestamp).toISOString()}] ${method} ${url.pathname}${url.search}`);
  const response = await next();
  console.log(`✅ [${new Date(timestamp).toISOString()}] Completed ${method} ${url.pathname}`);
  return response;
}
