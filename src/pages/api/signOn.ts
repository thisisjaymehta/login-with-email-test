import type { APIRoute } from "astro";
import { auth } from "@wix/essentials";
import { authentication } from "@wix/identity";


export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const elevatedSignOn = auth.elevate(authentication.signOn);
    const response = await elevatedSignOn({ email: body.email }, {});
    const token = await response.sessionToken;
    return new Response(
      JSON.stringify({
        token: token,
      }),
    );
  } catch (error) {
    console.log("error", error);
     return new Response(JSON.stringify(error));
  }
};
