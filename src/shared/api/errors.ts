/** `code` maps to a translation key in the "errors" namespace. */
export type DomainErrorCode =
  | 'storageUnavailable'
  | 'notFound'
  | 'forbidden'
  | 'invalidData'
  | 'emailTaken'
  | 'accountNotFound'
  | 'duplicateApplication'
  | 'ownPublication'
  | 'publicationInactive'
  | 'wrongRole'
  | 'invalidStatus'
  | 'reviewNotAllowed'
  | 'ownFavorite';

export class DomainError extends Error {
  constructor(readonly code: DomainErrorCode) {
    super(code);
    this.name = 'DomainError';
  }
}
