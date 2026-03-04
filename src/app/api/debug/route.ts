import { NextResponse } from "next/server";

interface DebugRequestBody {
  domain: string;
  errorMessage: string;
}

export async function POST(request: Request) {
  let body: DebugRequestBody;

  try {
    body = (await request.json()) as DebugRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  if (!body.domain || !body.errorMessage) {
    return NextResponse.json(
      { error: "Both 'domain' and 'errorMessage' are required" },
      { status: 400 },
    );
  }

  try {
    const backendResponse = await fetch("http://localhost:8080/api/debug", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!backendResponse.ok) {
      return NextResponse.json(
        { error: "Debug backend returned an error" },
        { status: 502 },
      );
    }

    const data = await backendResponse.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to reach debug backend" },
      { status: 502 },
    );
  }
}

