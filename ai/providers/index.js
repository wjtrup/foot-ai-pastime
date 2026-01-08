import { CONFIG } from '../config.js';
import mockProvider from './mockProvider.js';
import realProvider from './realProvider.js';

export function getProvider() {
  if (CONFIG.PROVIDER_MODE === 'real') {
    return realProvider;
  }
  return mockProvider;
}

export default { getProvider };