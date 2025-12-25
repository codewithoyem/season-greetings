import { z } from "zod";
import { insertWishSchema, wishes } from "./schema";

export const api = {
  wishes: {
    list: {
      method: "GET" as const,
      path: "/api/wishes",
      responses: {
        200: z.array(z.custom<typeof wishes.$inferSelect>()),
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/wishes",
      input: insertWishSchema,
      responses: {
        201: z.custom<typeof wishes.$inferSelect>(),
        400: z.object({ message: z.string() }),
      },
    },
  },
};
