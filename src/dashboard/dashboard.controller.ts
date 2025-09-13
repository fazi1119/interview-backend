import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

/**
 * DashboardController
 *
 * Plain JSDoc documentation for all dashboard endpoints (no Swagger).
 * Each handler returns the exact data structure used by the frontend charts.
 */
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  /**
   * GET /dashboard/metrics
   * Returns four high-level KPI cards for the dashboard left column.
   * @returns {{ value: number; label: string }[]} Array of KPI metrics
   */
  @Get('metrics')
  getMetrics() {
    return this.dashboardService.getMetrics();
  }

  /**
   * GET /dashboard/benefits
   * Returns bar-series data for the Benefits Verification chart.
   * @returns {{ month: string; Axolot: number; Position: number; Microlyte: number; Cobra: number }[]} Benefits data
   */
  @Get('benefits')
  getBenefits() {
    return this.dashboardService.getBenefitsVerification();
  }

  /**
   * GET /dashboard/product-analysis
   * Returns pie-slice data for the Product Order Analysis chart.
   * @returns {{ name: string; value: number; color: string }[]} Product analysis slices
   */
  @Get('product-analysis')
  getProductAnalysis() {
    return this.dashboardService.getProductAnalysis();
  }

  /**
   * GET /dashboard/product-orders
   * Returns stacked series data for the Products Ordered by Units (cm) chart.
   * @returns {{ month: string } & Record<string, number>[]} Product orders stacked data
   */
  @Get('product-orders')
  getProductOrders() {
    return this.dashboardService.getProductOrders();
  }
}


