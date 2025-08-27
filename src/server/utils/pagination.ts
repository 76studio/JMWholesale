/**
 * Pagination utilities
 */
import { Request } from 'express';

// Default pagination values
const DEFAULT_PAGE = 1;
const DEFAULT_PER_PAGE = 10;
const MAX_PER_PAGE = 200;

// Pagination parameters interface
export interface PaginationParams {
  page: number;
  perPage: number;
  skip: number;
}

// Extract pagination parameters from request
export function getPaginationParams(req: Request): PaginationParams {
  const page = Math.max(1, parseInt(req.query.page as string) || DEFAULT_PAGE);
  const perPage = Math.min(
    MAX_PER_PAGE,
    Math.max(1, parseInt(req.query.per_page as string) || DEFAULT_PER_PAGE)
  );
  
  return {
    page,
    perPage,
    skip: (page - 1) * perPage,
  };
}

// Create pagination metadata
export function createPaginationMeta(
  page: number,
  perPage: number,
  total: number
) {
  return {
    page,
    per_page: perPage,
    total,
  };
}

// Create paginated response
export function createPaginatedResponse<T>(
  data: T[],
  page: number,
  perPage: number,
  total: number
) {
  return {
    data,
    meta: createPaginationMeta(page, perPage, total),
  };
}

