import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { validate } from "@/lib/validate/validate";

export default async function proxy(request: NextRequest) {
  const publicRoutes = ["/login", "/register"];
  const pathname = request.nextUrl.pathname;

  const token = (await cookies()).get("x-auth-token")?.value;

  const isValid = await validate(token);

  if (isValid) {
    if (publicRoutes.includes(pathname)) {
      return NextResponse.redirect(new URL("/", request.url));
    } else {
      return NextResponse.next();
    }
  }
  if (!isValid) {
    if (publicRoutes.includes(pathname)) {
      return NextResponse.next();
    } else {
      (await cookies()).delete("x-auth-token");
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }
}

export const config = { matcher: ["/login", "/register"] };
