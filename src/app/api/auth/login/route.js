import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getUserByEmail } from "@/dao/usersDao";
import { startSession } from "@/lib/auth";

// A real bcrypt hash of a throwaway password
// Used so a login for an unknown email takes as long as one for a known email
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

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

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required" },
      { status: 400 },
    );
  }

  try {
    const user = await getUserByEmail(email);

    //bcrypt.compare(password, user.password) - comapre hashed password with hashed entered password
    const passwordMatches = await bcrypt.compare(
      password,
      user ? user.password_hash : DUMMY_HASH,
    );

    if (!user || !passwordMatches) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    await startSession(user.id);

    return NextResponse.json({ id: user.id, email: user.email });
  } catch (error) {
    console.error("Login failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
