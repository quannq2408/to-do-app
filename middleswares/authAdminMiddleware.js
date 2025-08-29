function adminMiddleware(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Cút mày phải admin đ đâu?" });
  }
  next();
}

export default adminMiddleware;
