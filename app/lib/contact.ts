import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(3).max(25),
  email: z.string().email(),
  country: z.enum(["malaysia", "thailand", "japan"]),
  message: z.string().max(500).optional(),
});