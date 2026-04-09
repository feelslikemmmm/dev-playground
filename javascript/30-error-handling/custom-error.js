export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }

  get isClientError() {
    return this.status >= 400 && this.status < 500;
  }
}

export class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function handle(error) {
  if (error instanceof ValidationError) return `${error.field}: ${error.message}`;
  if (error instanceof HttpError && error.isClientError) return `요청 오류 (${error.status})`;
  return '알 수 없는 오류';
}

console.log(handle(new ValidationError('email', '형식이 올바르지 않습니다')));
console.log(handle(new HttpError(404, 'Not Found')));
