// free signals: https://194-242-56-10.sslip.io/m/gh
import {z} from 'zod';

export const ClockSchema = z.looseObject({
  is_open: z.boolean(),
  next_close: z.string(),
  next_open: z.string(),
  timestamp: z.string(),
});
