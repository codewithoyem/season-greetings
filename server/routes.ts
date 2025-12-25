import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.wishes.list.path, async (_req, res) => {
    const wishes = await storage.getWishes();
    res.json(wishes);
  });

  app.post(api.wishes.create.path, async (req, res) => {
    try {
      const input = api.wishes.create.input.parse(req.body);
      const wish = await storage.createWish(input);
      res.status(201).json(wish);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Seed data if empty
  const existing = await storage.getWishes();
  if (existing.length === 0) {
    await storage.createWish({ name: "Santa", message: "Ho ho ho! Merry Christmas everyone!" });
    await storage.createWish({ name: "Elf on the Shelf", message: "Be good for goodness sake!" });
    await storage.createWish({ name: "Rudolph", message: "May your holidays be bright!" });
  }

  return httpServer;
}
