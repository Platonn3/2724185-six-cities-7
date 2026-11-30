import type {NextFunction, Request, Response} from 'express';
import {StatusCodes} from 'http-status-codes';
import type {DocumentFinder} from '../document-finder.interface.js';
import {HttpError} from '../exception-filter.js';
import type {Middleware} from './middleware.interface.js';

export class DocumentExistsMiddleware<T> implements Middleware {
  constructor(
    private readonly service: DocumentFinder<T>,
    private readonly parameter: string,
    private readonly entityName: string,
  ) {}

  public async execute(request: Request, response: Response, next: NextFunction): Promise<void> {
    const document = await this.service.findById(request.params[this.parameter]);
    if (!document) {
      throw new HttpError(StatusCodes.NOT_FOUND, `${this.entityName} not found`);
    }
    response.locals[this.parameter] = document;
    next();
  }
}
