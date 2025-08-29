function logger(req, res, next) {
  console.log(`${req.method} ${req.url} at ${new Date()}. Detail: ${req}`);
  next(); 
}

export default logger;