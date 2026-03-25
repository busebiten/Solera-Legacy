import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";
import { db, contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const result = SubmitContactBody.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { name, surname, email, message } = result.data;

  await db.insert(contactsTable).values({ name, surname, email, message });

  const response = SubmitContactResponse.parse({
    success: true,
    message: "Thank you for reaching out. We will be in touch shortly.",
  });

  res.json(response);
});

export default router;
