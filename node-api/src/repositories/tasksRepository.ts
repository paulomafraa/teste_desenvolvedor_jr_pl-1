import fs from "fs";
import path from "path";

interface Task {
  id: string;
  text: string;
  summary: string;
  lang: string;
}

export class TasksRepository {

  private filePath = path.join(__dirname, "../../tasks.json");
  private tasks: Task[] = [];
  
  constructor() {
    this.loadTasks();
  }

  private loadTasks() {
    if (fs.existsSync(this.filePath)) {
      const data = fs.readFileSync(this.filePath, "utf-8");
      this.tasks = JSON.parse(data);
    }
  }

  private saveTasks() {
    fs.writeFileSync(this.filePath, JSON.stringify(this.tasks, null, 2));
  }

  clearAllTasks(): void {
    this.tasks = [];
    this.saveTasks();
  }

  createTask(text: string, lang: string, summary: string): Task {
    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      text: text,
      lang: lang,
      summary: summary,
    };

    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find(function(task) {
      return task.id === id;
    });
  }

  deleteTask(id: string): boolean {
    const tamanhoOriginal = this.tasks.length;
    this.tasks = this.tasks.filter(function(task) {
      return task.id !== id;
    });

    if (this.tasks.length < tamanhoOriginal) {
      this.saveTasks();
      return true;
    }
    return false;
  }
}