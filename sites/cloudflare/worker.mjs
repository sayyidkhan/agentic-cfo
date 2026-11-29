// Public synthetic-data demo only. Never trust ChatGPT Sites dispatch headers on this origin.
const pages = new Set(["/","/dashboard","/cfo","/account","/settings"]);
const security = {
  "Cache-Control":"no-store",
  "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"no-referrer",
  "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'",
};
const json=(body,status=200)=>Response.json(body,{status,headers:security});
export default {
  async fetch(request, env) {
    const path=new URL(request.url).pathname;
    const read=request.method==="GET"||request.method==="HEAD";
    if(path==="/api/health") return read?json({ok:true,mode:"synthetic-demo",realDataEnabled:false}):json({error:"Method not allowed"},405);
    if(path==="/api/session") {
      if(request.method!=="GET") return json({error:"Method not allowed"},405);
      return json({signedIn:false,accountKey:null,realDataEnabled:false,signInPath:"/signin-with-chatgpt",signOutPath:"/signout-with-chatgpt"});
    }
    if(path.startsWith("/api/")) return json({error:"Personal storage is disabled on this independent demo. Use fictional records only."},401);
    if(["/signin-with-chatgpt","/signout-with-chatgpt","/callback"].includes(path)) {
      return new Response("Sign-in is not available in this Cloudflare demo. Return to /account or /dashboard. Use fictional data only.",{status:503,headers:{...security,"Content-Type":"text/plain; charset=utf-8"}});
    }
    if(!read) return json({error:"Method not allowed"},405);
    if(pages.has(path)) {
      const asset=await env.ASSETS.fetch(new Request(new URL("/index.html",request.url),{method:request.method}));
      const headers=new Headers(asset.headers);
      for(const [k,v] of Object.entries(security)) headers.set(k,v);
      return new Response(asset.body,{status:asset.status,headers});
    }
    return env.ASSETS.fetch(new Request(request.url,{method:request.method}));
  }
};
