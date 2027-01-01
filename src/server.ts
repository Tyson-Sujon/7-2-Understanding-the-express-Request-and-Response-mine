import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cookieParser from "cookie-parser";
const app: Application = express();
const port = 5000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use(express.json());
app.get("/", (req: Request, res: Response) => {
  // console.log(req);

  // res.send("this is root rouht");
  res.status(200).json({
    success: true,
    message: "this is root route",
    author: "PH",
  });
});

app.post("/", async (req: Request, res: Response) => {
  console.log(req.body);
});

app.listen(port, () => {
  console.log(`the express server is running on the ${port}`);
});
