// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {Account} from '../database/models/Account.js';

export const getAccountOrError = (userId: string, accountId: number) => {
  const account = Account.findByUserIdAndId(userId, accountId);

  if (!account) {
    throw new Error(`Account with ID "${accountId}" not found or does not belong to you`);
  }

  return account;
};
