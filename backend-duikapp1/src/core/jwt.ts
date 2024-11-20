import config from 'config';
import util from 'node:util';
import jwt from 'jsonwebtoken';
import type { User } from '../types/user.js';
import type { JwtPayload, Secret, SignOptions, VerifyOptions } from 'jsonwebtoken';

const JWT_AUDIENCE = config.get<string>('auth.jwt.audience');
const JWT_SECRET = config.get<string>('auth.jwt.secret');
const JWT_ISSUER = config.get<string>('auth.jwt.issuer');
const JWT_EXPERATION_INTERVAL = config.get<string>('auth.jwt.expirationInterval');

const asyncJWTSign = util.promisify<JwtPayload, Secret, SignOptions, string>(jwt.sign);

const asyncJWTVerify = util.promisify<string, Secret, VerifyOptions, JwtPayload>(jwt.verify);

export const generateJWT = async (user: User): Promise<string> => {
  // hier beslissen wat de data moet zijn
  const tokenData = { roles: user.roles };

  const signOptions: SignOptions = {
    expiresIn: JWT_EXPERATION_INTERVAL,
    audience: JWT_AUDIENCE,
    issuer: JWT_ISSUER,
    subject: `${user.id}`,
  };

  return await asyncJWTSign(tokenData, JWT_SECRET, signOptions);
};

export const verifyJWT = async (authToken: string): Promise<JwtPayload> => {
  const verifyOptions: VerifyOptions = {
    audience: JWT_AUDIENCE,
    issuer: JWT_ISSUER,
  };

  return await asyncJWTVerify(authToken, JWT_SECRET, verifyOptions);
};