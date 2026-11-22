import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createUser } from "@/dao/usersDao";
import { startSession } from "@/lib/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(body.password ?? "");

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ message: "Invalid email" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json(
      { message: "Password must be at least 8 characters" },
      { status: 400 },
    );
  }

  try {
    // bcrypt.hash(password, 12) - hash password with cost factor 12 (how computationally expensive the hashing is)
    const passwordHash = await bcrypt.hash(password, 12);
    const userId = await createUser(email, passwordHash);

    await startSession(userId);

    return NextResponse.json({ id: userId, email }, { status: 201 });
  } catch (error) {
    if (error.message === "Email is already registered") {
      return NextResponse.json({ message: error.message }, { status: 409 });
    }
    console.error("Signup failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
