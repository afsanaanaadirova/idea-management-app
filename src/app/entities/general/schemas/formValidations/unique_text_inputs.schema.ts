import { z } from "zod";

export const uniqueTextInputs = ({
  msg = "Bu mətn artıq əlavə edilib",
  hasSimvol = true,
}: {
  msg?: string;
  hasSimvol?: boolean;
}) =>
  z
    .array(z.object({ value: z.string() }))
    .optional()
    .superRefine((arr, ctx) => {
      if (!arr) return;

      const seen = new Set<string>();
      const allowedRe = /^[\p{L}\p{N} ,:;+_()/\\-]+$/u;

      arr.forEach((it, i) => {
        const raw = it.value ?? "";
        const key = raw.trim();

        if (!key) return;

        if (!hasSimvol && !allowedRe.test(key)) {
          ctx.addIssue({
            path: [i, "value"],
            code: z.ZodIssueCode.custom,
            message:
              "Yolverilməyən simvol var. Yalnız hərf, rəqəm, boşluq və , : ; + - _ ( ) / \\ icazəlidir.",
          });
        }

        if (seen.has(key)) {
          ctx.addIssue({
            path: [i, "value"],
            code: z.ZodIssueCode.custom,
            message: msg,
          });
        } else {
          seen.add(key);
        }
      });
    });
