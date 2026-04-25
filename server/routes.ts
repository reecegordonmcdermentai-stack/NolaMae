import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEntrySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/families/join", async (req, res) => {
    try {
      const { code } = z.object({ code: z.string().min(1).max(20) }).parse(req.body);
      const { family, isNew } = await storage.getOrCreateFamily(code);
      res.json({ family, isNew });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.get("/api/families/:code/entries", async (req, res) => {
    try {
      const code = req.params.code;
      const familyEntries = await storage.getEntriesByFamily(code);
      res.json(familyEntries);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post("/api/families/:code/entries", async (req, res) => {
    try {
      const code = req.params.code;
      const body = insertEntrySchema.parse({
        ...req.body,
        familyCode: code,
        timestamp: req.body.timestamp ?? Date.now(),
      });
      const entry = await storage.addEntry(body);
      res.status(201).json(entry);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.delete("/api/entries/:id", async (req, res) => {
    try {
      await storage.deleteEntry(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  return httpServer;
}
