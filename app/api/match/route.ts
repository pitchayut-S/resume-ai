import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";
import { normalizeText } from "@/lib/text";
import { extractSkills } from "@/lib/skills";
import { calculateMatchScore } from "@/lib/match";
import { generateSuggestions } from "@/lib/suggestion";
import { SKILL_DICTIONARY } from "@/lib/skills";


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

    const { resumeId, jobId } = await req.json();

    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!resume || !job) {
      return NextResponse.json(
        { error: "Resume or Job not found" },
        { status: 404 }
      );
    }

    const resumeSkills = extractSkills(
      normalizeText(resume.extractedText || "")
    );

    const jobSkills = extractSkills(
      normalizeText(job.description)
    );

    const result = calculateMatchScore(resumeSkills, jobSkills);

    const suggestions = generateSuggestions(
      result.missing,
      SKILL_DICTIONARY
    );


    const savedResult = await prisma.matchResult.create({
      data: {
        score: result.score,
        matched: result.matched,
        missing: result.missing,
        resumeId,
        jobId,
        userId: decoded.userId,
      }
    });

    return NextResponse.json({...savedResult,suggestions,});
    
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Match failed" },
      { status: 500 }
    );
  }
}

