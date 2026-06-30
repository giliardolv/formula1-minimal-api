import fastify from "fastify";
import cors from "@fastify/cors";
import { teams, drivers } from "./data/api-repository";

const server = fastify({ logger: true });
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : undefined;

server.register(cors, { origin: "*" });

interface DriverParams {
  id: string;
}

server.get("/teams", async (req, res) => {
  res.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (req, res) => {
  res.type("application/json").code(200);
  return { drivers };
});

server.get<{ Params: DriverParams }>("/drivers/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) {
    res.type("aplication/json").code(404);
  } else {
    res.type("aplication/json").code(200);
    return { driver };
  }
});

server.get<{ Params: DriverParams }>("/teams/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const team = teams.find((t) => t.id === id);

  if (!team) {
    res.type("aplication/json").code(404);
  } else {
    res.type("aplication/json").code(200);
    return { team };
  }
});

server.listen({ port: PORT }, () => {
  console.log(`Server listening on port ${PORT}`);
});
