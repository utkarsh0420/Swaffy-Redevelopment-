import { NextResponse } from "next/server"
import { answerWebsiteQuery } from "@/lib/chatbot-knowledge"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const message = typeof body?.message === "string" ? body.message : ""
    const pathname = typeof body?.pathname === "string" ? body.pathname : undefined

    if (message.length > 500) {
      return NextResponse.json(
        { error: "Message is too long. Please keep questions under 500 characters." },
        { status: 400 }
      )
    }

    const result = answerWebsiteQuery(message, pathname)
    return NextResponse.json(result)
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    )
  }
}
