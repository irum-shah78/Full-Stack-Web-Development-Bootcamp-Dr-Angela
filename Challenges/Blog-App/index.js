import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

let posts = [];

app.get("/", (req, res) => {
    res.render("index.ejs", { posts: posts });
});

app.post("/create", (req, res) => {
    const { title, content } = req.body;
    posts.push({ id: Date.now().toString(), title, content });
    res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render("edit.ejs", { post: post });
});

app.post("/edit/:id", (req, res) => {
    const { title, content } = req.body;
    const post = posts.find(p => p.id === req.params.id);
    post.title = title;
    post.content = content;
    res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
    posts = posts.filter(p => p.id !== req.params.id);
    res.redirect("/");
});


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
