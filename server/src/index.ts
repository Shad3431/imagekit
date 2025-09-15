import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import ImageKit from "imagekit";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const ik = new ImageKit({
    urlEndpoint: process.env.IK_URL_ENDPOINT as string,
    publicKey: process.env.IK_PUBLIC_KEY as string,
    privateKey: process.env.IK_PRIVATE_KEY as string,
});


app.get("/ping", (_req: Request, res: Response) => {
    res.send("pong");
});


app.get("/auth", (_req: Request, res: Response) => {
    const auth = ik.getAuthenticationParameters(); // { token, expire, signature }
    res.send(auth);
});

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => {
    console.log(`[server] up on http://localhost:${PORT}`);
});
