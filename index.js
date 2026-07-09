
import express from "express";
import cookieparser from "cookie-parser";
import cors from "cors";
import { hash, compare } from "bcryptjs";

import { PORT } from "./config/config.service.js";
import { fake_DB } from "./fake_DB/fake_DB.js";
import {
    Create_Access_Token,
    Create_Refresh_Token
} from "./Token/token.js";

const app = express();

app.use(express.json());
app.use(cookieparser());
app.use(cors());

app.get("/", (req, res) => {
    console.log("Hello JWT");
    res.send("Hello JWT");
});

app.post("/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = fake_DB.find((user) => user.email === email);

        if (user) {
            throw new Error("User Exists");
        }

        const hashpassword = await hash(password, 10);

        fake_DB.push({
            id: fake_DB.length,
            email,
            password: hashpassword,
        });

        console.log(fake_DB);

        res.status(201).send({
            message: "User Created",
        });
    } catch (err) {
        res.status(400).send({
            message: err.message,
        });
    }
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = fake_DB.find((user) => user.email === email);

        if (!user) {
            throw new Error("User Not Exists");
        }

        // const valid = await compare(password, user.password);

        // if (!valid) {
        //     throw new Error("Error password");
        // }

        const access_Token = Create_Access_Token(user.id);
        const refresh_Token = Create_Refresh_Token(user.id);

        console.log("User :", user);
        console.log("Access Token :", access_Token);
        console.log("Refresh Token :", refresh_Token);

        res.cookie("refreshToken", refresh_Token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
        });

        res.status(200).send({
            message: "User Found",
            email: user.email,
            accessToken: access_Token,
            
        });
    } catch (err) {
        res.status(400).send({
            message: err.message,
        });
    }
});

app.listen(PORT, () => {
    console.log(`SERVER Running ${PORT}`);
});

