// through express
// const express = require("express");
// const bodyParser = require("body-parser");
// const { body, validationResult } = require("express-validator");

// const app = express();
// app.use(bodyParser.urlencoded({ extended: false }));

// app.set("view engine", "ejs"); // optional if you want views

// app.get("/", (req, res) => {
//     res.send(`
//     <h2>Register</h2>
//     <form method="POST" action="/submit">
//       <input name="name" placeholder="Name"/><br/>
//       <input name="email" placeholder="Email"/><br/>
//       <input name="password" type="password" placeholder="Password"/><br/>
//       <button type="submit">Submit</button>
//     </form>
//   `);
// });




// app.post(
//     "/submit",

//     // ✅ VALIDATION RULES
//     [
//         body("name")
//             .notEmpty().withMessage("Name is required")
//             .isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),

//         body("email")
//             .notEmpty().withMessage("Email is required")
//             .isEmail().withMessage("Invalid email format"),

//         body("password")
//             .notEmpty().withMessage("Password is required")
//             .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
//     ],

//     // ✅ CONTROLLER
//     (req, res) => {
//         const errors = validationResult(req);

//         if (!errors.isEmpty()) {
//             // ❌ VALIDATION FAILED
//             return res.send(`
//         <h3>Validation Errors:</h3>
//         <ul>
//           ${errors.array().map(err => `<li>${err.msg}</li>`).join("")}
//         </ul>
//         <a href="/">Go Back</a>
//       `);
//         }

//         // ✅ SUCCESS
//         res.send("<h2>Form submitted successfully ✅</h2>");
//     }
// );

// app.listen(3000, () => console.log("Server running on http://localhost:3000"));


// through http server

const http = require("http");

http.createServer((req, res) => {

    if (req.url === "/" && req.method === "GET") {
        res.end(`
      <h2>Register</h2>
      <form method="POST" action="/submit">
        <input name="name" placeholder="Name"><br>
        <input name="email" placeholder="Email"><br>
        <input type="password" name="password" placeholder="Password"><br>
        <button>Submit</button>
      </form>
    `);
    }

    else if (req.url === "/submit" && req.method === "POST") {
        let body = "";

        req.on("data", d => body += d);
        req.on("end", () => {

            const p = new URLSearchParams(body);
            const name = p.get("name");
            const email = p.get("email");
            const pass = p.get("password");

            let errors = [];
            if (!name || name.length < 3) errors.push("Invalid Name");
            if (!email.includes("@")) errors.push("Invalid Email");
            if (!pass || pass.length < 6) errors.push("Weak Password");

            if (errors.length)
                res.end("Errors: <br>" + errors.join("<br>"));
            else
                res.end("Form submitted successfully ✅");
        });
    }

}).listen(3000);
