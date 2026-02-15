import { NextResponse } from "next/server"
import mongoose from "mongoose"
import { connectDB } from "@/lib/mongodb"

const ContactSchema = new mongoose.Schema(
  {
    name: String,
    message: String,
  },
  { timestamps: true }
)

const Contact =
  mongoose.models.Contact || mongoose.model("Contact", ContactSchema)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, message } = body

    await connectDB()

    const newContact = await Contact.create({
      name,
      message,
    })

    return NextResponse.json({ success: true, data: newContact })
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 })
  }
}