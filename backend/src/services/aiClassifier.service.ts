import { openai } from "../config/openai";
import { Category, CATEGORIES } from "../constants/categories";
import { FileMetadata } from "../types/file.types";

export class AIClassifierService {
  async classify(file: FileMetadata): Promise<Category> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a file classification assistant. Classify the given file into one of these categories ONLY: ${CATEGORIES.join(
              ", "
            )}. Return ONLY the category name. No explanations, no formatting. If unsure, return "Others".`,
          },
          {
            role: "user",
            content: `File Name: ${file.name}\nExtension: ${file.extension}`,
          },
        ],
        temperature: 0,
      });

      const category = response.choices[0].message.content?.trim() as Category;

      if (CATEGORIES.includes(category)) {
        return category;
      }

      return "Others";
    } catch (error) {
      console.error("AI Classification Error:", error);
      return "Others";
    }
  }
}
