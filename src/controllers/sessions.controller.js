import SessionsService from "../services/sessions.service.js";

const sessionsService = new SessionsService();

export const loginUser = async (req, res) => {
  try {
    const result = await sessionsService.login(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};