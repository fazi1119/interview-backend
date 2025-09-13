import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  /**
   * Returns KPI metrics displayed as cards in the dashboard left column.
   */
  getMetrics() {
    return [
      { value: 96, label: 'Open Invoices' },
      { value: 35, label: 'Benefit Verifications' },
      { value: 28, label: 'Dental Support' },
      { value: 96, label: 'Orders Shipped' },
    ];
  }

  /**
   * Returns series for the Benefits Verification bar chart.
   */
  getBenefitsVerification() {
    return [
      { month: 'JAN 2023', Axolot: 125, Position: 110, Microlyte: 100, Cobra: 65 },
      { month: 'FEB 2023', Axolot: 120, Position: 115, Microlyte: 95, Cobra: 70 },
      { month: 'MAR 2023', Axolot: 130, Position: 120, Microlyte: 105, Cobra: 75 },
      { month: 'APR 2023', Axolot: 125, Position: 125, Microlyte: 110, Cobra: 65 },
      { month: 'MAY 2023', Axolot: 120, Position: 115, Microlyte: 100, Cobra: 70 },
      { month: 'JUN 2023', Axolot: 115, Position: 110, Microlyte: 95, Cobra: 65 },
    ];
  }

  /**
   * Returns slices for the Product Order Analysis pie chart.
   */
  getProductAnalysis() {
    return [
      { name: 'Trail Life S...', value: 392, color: '#C4B5FD' },
      { name: 'Amino Techn...', value: 925, color: '#059669' },
      { name: 'Imbed', value: 2300, color: '#94A3B8' },
      { name: 'Other', value: 600, color: '#5B82F3' },
    ];
  }

  /**
   * Returns stacked bar data for Products Ordered by Units (cm).
   */
  getProductOrders() {
    return [
      { month: 'JAN 2023', 'Axolot Biologie': 120, 'Mission Biomed': 180, Imbed: 140, 'Amino Tech': 60 },
      { month: 'FEB 2023', 'Axolot Biologie': 130, 'Mission Biomed': 190, Imbed: 150, 'Amino Tech': 65 },
      { month: 'MAR 2023', 'Axolot Biologie': 220, 'Mission Biomed': 320, Imbed: 280, 'Amino Tech': 330 },
      { month: 'APR 2023', 'Axolot Biologie': 210, 'Mission Biomed': 310, Imbed: 270, 'Amino Tech': 320 },
      { month: 'MAY 2023', 'Axolot Biologie': 140, 'Mission Biomed': 200, Imbed: 160, 'Amino Tech': 50 },
      { month: 'JUN 2023', 'Axolot Biologie': 150, 'Mission Biomed': 210, Imbed: 170, 'Amino Tech': 55 },
      { month: 'JUL 2023', 'Axolot Biologie': 145, 'Mission Biomed': 205, Imbed: 165, 'Amino Tech': 52 },
      { month: 'AUG 2023', 'Axolot Biologie': 180, 'Mission Biomed': 250, Imbed: 200, 'Amino Tech': 220 },
      { month: 'SEP 23', 'Axolot Biologie': 240, 'Mission Biomed': 350, Imbed: 310, 'Amino Tech': 350 },
      { month: 'OCT 23', 'Axolot Biologie': 130, 'Mission Biomed': 180, Imbed: 150, 'Amino Tech': 40 },
      { month: 'NOV 23', 'Axolot Biologie': 135, 'Mission Biomed': 185, Imbed: 155, 'Amino Tech': 45 },
      { month: 'DEC 23', 'Axolot Biologie': 132, 'Mission Biomed': 182, Imbed: 152, 'Amino Tech': 42 },
    ];
  }
}


