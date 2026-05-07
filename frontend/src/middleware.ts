import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;

  // Protect /area-do-usuario and its sub-routes, strictly matching the path structure
  const isProtectedArea = url.pathname === "/area-do-usuario" || url.pathname.startsWith("/area-do-usuario/");
  const isLoginPage = url.pathname === "/area-do-usuario/login" || url.pathname === "/area-do-usuario/login/";

  if (isProtectedArea && !isLoginPage) {
    const token = cookies.get("payload-token");

    if (!token) {
      return redirect("/area-do-usuario/login");
    }
  }

  return next();
});
