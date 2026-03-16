import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";
import { normalizeText } from "@/lib/text";
import { extractSkills } from "@/lib/skills";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    let decoded: { userId: string };
    try {
      decoded = verifyToken(token) as { userId: string };
    } catch {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const { resumeId } = await req.json();

    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume) {
      return NextResponse.json(
        { error: "Resume not found" },
        { status: 404 }
      );
    }

    const cleanedText = normalizeText(resume.extractedText || "");
    const skills = extractSkills(cleanedText);

    return NextResponse.json({
      skills,
      totalSkillsFound: skills.length,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Analyze failed" },
      { status: 500 }
    );
  }
}
