export interface IAuthValidator {
  validate(token: string): Promise<any>;
}

export interface TokenPayload {
  realm_access?: { roles: string[] };
  resource_access?: Record<string, { roles: string[] }>;
  aud?: string | string[];
  iss?: string;
  [key: string]: any;
}

export interface ITokenValidator {
  validate(token: string): Promise<TokenPayload>;
}
