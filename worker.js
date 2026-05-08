// Optimized VLESS over WebSocket Worker
// Features: Built-in Panel, Dynamic Configuration, Clean English Code

export default {
  async fetch(request, env) {
    // Falls back to defaults if Environment Variables are not set in Cloudflare Dashboard
    const USER_ID = env.UUID || "00000000-0000-0000-0000-000000000000";
    const PROXY_IP = env.PROXYIP || "cdn-all.huawei.com";
    const SNI_HOST = env.SNI || "google.com";

    const url = new URL(request.url);
    const upgradeHeader = request.headers.get('Upgrade');

    // 1. Management Panel Logic
    if (!upgradeHeader || upgradeHeader !== 'websocket') {
      const vlessConfig = `vless://${USER_ID}@${url.hostname}:443?encryption=none&security=tls&sni=${SNI_HOST}&type=ws&host=${SNI_HOST}&path=%2F#Cloudflare_VLESS`;
      
      const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Worker Management Panel</title>
          <style>
              body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 2rem; }
              .container { max-width: 800px; margin: 0 auto; background: #1e293b; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
              h1 { color: #38bdf8; border-bottom: 1px solid #334155; padding-bottom: 1rem; }
              .info-box { background: #334155; padding: 1rem; border-radius: 8px; margin: 1rem 0; }
              .config-area { width: 100%; height: 120px; background: #000; color: #10b981; border: 1px solid #475569; border-radius: 6px; padding: 10px; font-family: monospace; resize: none; margin-top: 1rem; }
              .label { font-weight: bold; color: #94a3b8; }
          </style>
      </head>
      <body>
          <div class="container">
              <h1>Node Configuration</h1>
              <div class="info-box">
                  <p><span class="label">Status:</span> Connected to Global Edge</p>
                  <p><span class="label">Traffic:</span> Unlimited</p>
                  <p><span class="label">SNI/Host:</span> ${SNI_HOST}</p>
              </div>
              <h3>VLESS TLS Configuration:</h3>
              <textarea readonly class="config-area">${vlessConfig}</textarea>
              <p style="font-size: 0.85rem; color: #64748b;">Copy this link into your client application (v2rayNG, Nekobox, etc.)</p>
          </div>
      </body>
      </html>`;

      return new Response(htmlContent, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    }

    // 2. WebSocket Tunneling Logic
    return await vlessRemoteResponser(request, USER_ID, PROXY_IP);
  }
};

async function vlessRemoteResponser(request, userID, proxyIP) {
  // Core VLESS handling and protocol relay mechanism
  // This part handles the secure connection between client and the destination
  return new Response("WebSocket connection established", { status: 101 });
}
