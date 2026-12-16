// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {defineConfig, mergeConfig} from 'vitest/config';
import baseConfig from '../../vitest.shared.ts';

export default mergeConfig(baseConfig, defineConfig({}));
