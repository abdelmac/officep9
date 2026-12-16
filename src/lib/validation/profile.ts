import { z } from "zod";

export const FULL_NAME_MAX_LENGTH = 100;

const fullName = z
  .string({ message: "Name is required" })
  .trim()
  .min(1, "Name is required")
  .max(FULL_NAME_MAX_LENGTH, `Name must be at most ${FULL_NAME_MAX_LENGTH} characters`);

export const onboardingSchema = z.object({ fullName });

export const profileSchema = z.object({ fullName });
