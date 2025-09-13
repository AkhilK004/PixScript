import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  let token = req.headers.token || req.query.token;

  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!token && typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    return res.json({ success: false, message: "Not Authorized. Login Again" });
  }

  try {
    const jwtSecret = process.env.JWT_SECRET || "secret";
    const tokenDecode = jwt.verify(token, jwtSecret);

    if (tokenDecode.id) {
      req.body = req.body || {};
      req.body.userId = tokenDecode.id;
      next();
    } else {
      return res.json({ success: false, message: "Not Authorized. Login Again" });
    }
  } catch (error) {
    console.error("JWT verification error:", error.message);
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;
