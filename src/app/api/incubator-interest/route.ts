const CLOUD_FUNCTION_URL =
  "https://boundaryunknown-d7f4jvd0c023900e-1327252750.ap-shanghai.app.tcloudbase.com/incubator-interest";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return Response.json({ error: "请求格式有误" }, { status: 415 });
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).length > 16000) {
    return Response.json({ error: "填写内容过长" }, { status: 413 });
  }

  try {
    const upstream = await fetch(CLOUD_FUNCTION_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const result = await upstream.json();
    return Response.json(result, {
      status: upstream.status,
      headers: { "cache-control": "no-store" },
    });
  } catch {
    return Response.json(
      { error: "提交暂时失败，请稍后重试" },
      { status: 502 },
    );
  }
}
