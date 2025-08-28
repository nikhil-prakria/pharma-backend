import express from "express";
import cors from "cors";
import passport from "passport";
import mongoose from "mongoose";

// Global Error Handler
import { ErrorHandler } from "./middlewares/errorHandler.middleware";
import { RouteErrorHandler } from "./middlewares/routeErrorHandler.middleware";

import path from "path";
import faqRouter from "./routes/faq.route";
import blogRouter from "./routes/blog.route";
import inquiryRouter from "./routes/inquiry.route";
import productRouter from "./routes/product.route";
import testimonialRouter from "./routes/testimonial.route";
import eventRouter from "./routes/event.route";
import sliderRouter from "./routes/slider.route";

const app = express();

//Use of CORS
app.use(cors());

//Use of Express JSON CONFIG
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(passport.initialize());

type CustomExpress = {
  run: () => void;
} & typeof app;

app.use("/temp", express.static(path.join(process.cwd(), "temp")));

//routes declaration
app.use("/api/faq", faqRouter);
app.use("/api/blog", blogRouter);
app.use("/api/inquiry", inquiryRouter);
app.use("/api/product", productRouter);
app.use("/api/testimonial", testimonialRouter);
app.use("/api/event", eventRouter);
app.use("/api/slider", sliderRouter);

// Invalid Path Error Handler 
app.use(RouteErrorHandler);
// Error handler MiddleWare
app.use(ErrorHandler);

(app as CustomExpress).run = async () => {
  try {
    //  ADD you pre run code here
    console.log(process.env.PORT);
    app.listen(process.env.PORT ?? 4000, () => {
      console.log(
        "⚙️",
        ` Server is running at port : ${process.env.PORT ?? 4000}`
      );
    });
    const mongoURL: string = process.env.DB_URI!;
    await mongoose.connect(mongoURL);
    console.log("Database connected 🛢");
  } catch (err) {
    console.error((err as Error).message);
    process.exit(1);
  }
};

export default app as CustomExpress;
