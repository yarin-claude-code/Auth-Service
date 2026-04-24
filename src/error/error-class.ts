class HttpError {
  name?: string;
  status: number;
  message: string;

  constructor(options: { status: number; message: string; name?: string }) {
    this.status = options.status || 500;
    this.message = options.message;
    this.name = options.name || " Internal Server Error ";
  }
}

export default HttpError;
