import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { runPlanner } from "./agent/planner.js";
import { runGenerator } from "./agent/generator.js";
import { runExplainer } from "./agent/explainer.js";
import { validatePlan } from "./agent/validator.js";
import { saveVersion, getVersions } from "./memory/store.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { userInput, previousPlan } = req.body;
    const plan = await runPlanner(userInput, previousPlan);
    validatePlan(plan);
    const code = runGenerator(plan);
    const explanation = await runExplainer(plan, previousPlan);
    saveVersion({ userInput, plan, code, explanation });
    res.json({ plan, code, explanation });
  } catch (err:any) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/versions", (req, res) => {
  res.json(getVersions());
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
