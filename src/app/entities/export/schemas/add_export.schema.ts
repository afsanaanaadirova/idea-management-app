import * as z from "zod/mini";

export const addExportSchema = z.object({
  permitCode: z.union([
    z.object({
      id: z.number(),
      name: z.string(),
    }),
    z.null(),
  ]).check(z.refine((val) => val !== null, "Doldurulmalıdır")),
  country: z.string().check(z.minLength(1, "Doldurulmalidir")),
  permitType: z.string().check(z.minLength(1, "Doldurulmalidir")),
  permitKind: z.string().check(z.minLength(1, "Doldurulmalidir")),
  deficitRate: z.string().check(z.minLength(1, "Doldurulmalidir")),
  firstNumber: z.string().check(z.minLength(1, "Doldurulmalidir")),
  lastNumber: z.string().check(z.minLength(1, "Doldurulmalidir")),
  totalCount: z.string(),
  sentCountry: z.union([
    z.object({
      id: z.number(),
      name: z.string(),
    }),
    z.null(),
  ]).check(z.refine((val) => val !== null, "Doldurulmalıdır")),

  description: z.string().check(z.minLength(1, "Doldurulmalidir")),
}).check(
  z.refine(
    (data) => {
      if (!data.firstNumber || !data.lastNumber) return true;
      const first = Number(data.firstNumber);
      const last = Number(data.lastNumber);
      return last > first;
    },
    {
      message: "Son nömrə başlanğıc nömrədən kiçik və ya eyni ola bilməz",
      path: ["lastNumber"],
    }
  )
);
