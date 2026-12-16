// free signals: https://194-242-56-10.sslip.io/m/gh
import type {Page} from '@playwright/test';

export class BacktestPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/backtest');
  }

  async run(): Promise<void> {
    await this.page.getByRole('button', {name: 'Run Backtest'}).click();
  }
}
