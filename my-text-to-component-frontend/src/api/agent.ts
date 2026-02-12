import axios from "axios";

export async function generateUI(payload: {
  userInput: string;
  previousPlan?: any;
}) {
  const res = await axios.post("http://localhost:5000/generate", payload);
  return res.data;
}
