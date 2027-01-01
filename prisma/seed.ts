import { PrismaClient, Language, CodeLanguage, Difficulty } from "@prisma/client";
import {
  englishPassages,
  certificatePassages,
} from "../src/features/typing/lib/passages";
import { codeSnippets } from "../src/features/typing/lib/codePassages";
import { hindiPassages } from "../src/features/typing/lib/hindiPassages";
import { CODE_LANGUAGES } from "../src/lib/constants";

const prisma = new PrismaClient();

const codePassages = CODE_LANGUAGES.flatMap((name) =>
  codeSnippets[name].map((content) => ({
    content,
    language: Language.CODE,
    codeLanguage: name.toUpperCase() as CodeLanguage,
    difficulty: Difficulty.INTERMEDIATE,
    mode: "NORMAL" as const,
  }))
);

async function main() {
  console.log("Seeding code passages...");
  for (const passage of codePassages) {
    const existing = await prisma.passage.findFirst({
      where: { content: passage.content },
    });
    if (!existing) {
      await prisma.passage.create({
        data: {
          ...passage,
          wordCount: passage.content.split(/\s+/).length,
          charCount: passage.content.length,
          isActive: true,
        },
      });
    }
  }

  console.log("Seeding english passages...");
  for (const p of englishPassages) {
    const existing = await prisma.passage.findFirst({ where: { content: p.content } });
    if (!existing) {
      await prisma.passage.create({
        data: {
          content: p.content,
          language: Language.ENGLISH,
          category: p.category,
          difficulty: p.difficulty.toUpperCase() as Difficulty,
          mode: "NORMAL" as any,
          wordCount: p.wordCount,
          charCount: p.content.length,
          isActive: true,
        },
      });
    }
  }

  console.log("Seeding hindi passages...");
  for (const p of hindiPassages) {
    const existing = await prisma.passage.findFirst({ where: { content: p.content } });
    if (!existing) {
      await prisma.passage.create({
        data: {
          content: p.content,
          language: Language.HINDI,
          category: p.category,
          difficulty: Difficulty.INTERMEDIATE,
          mode: "NORMAL",
          wordCount: p.content.split(" ").length,
          charCount: p.content.length,
          isActive: true,
        },
      });
    }
  }

  console.log("Seeding certificate passages...");
  for (const p of certificatePassages) {
    const existing = await prisma.passage.findFirst({ where: { content: p.content } });
    if (!existing) {
      await prisma.passage.create({
        data: {
          content: p.content,
          language: Language.ENGLISH,
          category: p.category,
          difficulty: p.difficulty.toUpperCase() as Difficulty,
          mode: "CERTIFICATE" as any,
          wordCount: p.wordCount,
          charCount: p.content.length,
          isActive: true,
        },
      });
    }
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
