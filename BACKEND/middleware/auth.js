import jwt from "jsonwebtoken";
export const verifyToken = async(req, res, next) => {
  let token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ message: "Authorization token missing" });
  }
  token = token.split(" ")[1]; // Remove "Bearer " prefix
 
  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }else{
      req.user = decoded; // Attach the decoded user information to the request object
      next(); // Proceed to the next middleware or route handler
    }
  });
}