import { Router, Request, Response } from "express";
import { TasksRepository } from "../repositories/tasksRepository";
import axios from "axios";

const router = Router();
const tasksRepository = new TasksRepository();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { text, lang } = req.body;

    const supportedLangs = ["pt", "en", "es"];
    if (!supportedLangs.includes(lang)) {
      return res.status(400).json({ error: "Language not supported" });
    }

    if (!text) {
      return res.status(400).json({ error: "Faltam dados." });
    }

    const pythonResponse = await axios.post("http://localhost:8000/summarize", { text, lang });
    const summary = pythonResponse.data.summary;

    const task = tasksRepository.createTask(text, lang, summary);
    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ error: "Erro na IA ou conexão com serviço Python" });
  }
});

router.get("/", (req: Request, res: Response) => {
  return res.json(tasksRepository.getAllTasks());
});

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const task = tasksRepository.getTaskById(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.json(task);
});

router.delete("/", (req: Request, res: Response) => {
  tasksRepository.clearAllTasks();
  return res.status(204).send();
});

router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = tasksRepository.deleteTask(id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }
  return res.status(204).send();
});

export default router;