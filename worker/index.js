const API_ORIGIN = "https://e-commerce-app-p5as.onrender.com";


export default { 
   async fetch(request, env) {
    const url = new URL(request.url);

    if(!url.pathname.startsWith("/api/")){
      const target = new URL(url.pathname + url.search, API_ORIGIN);
      return fetch(new Request(target, request), { redirect: "manual" })
    }

    return env.ASSETS.fetch(request); 
  }
};
