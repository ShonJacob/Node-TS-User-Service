export class ErrorResponse {
  status: string;
  message: string;
  details?: string;

  constructor(message: string, details?: string) {
    this.status = "error";
    this.message = message;
    if (details) this.details = details;
  }
}
