export interface DocumentFinder<T> {
  findById(id: string): Promise<T | null>;
}
