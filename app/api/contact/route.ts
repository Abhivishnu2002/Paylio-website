import { NextResponse } from "next/server";

export async function GET() {
  const accessKey = process.env.web3form_key;
  if (!accessKey) {
    console.error("Web3Forms access key is not set in environment variables (.env).");
    return NextResponse.json(
      { success: false, message: "Contact support key missing on the server." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, key: accessKey });
}
