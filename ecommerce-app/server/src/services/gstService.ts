export const gstService = {
  /**
   * Calculate GST split (CGST+SGST for intra-state, IGST for inter-state)
   */
  calculate(amount: number, gstRate: number, isInterState = false) {
    const gstAmount = (amount * gstRate) / 100;
    if (isInterState) {
      return { igst: gstAmount, cgst: 0, sgst: 0, total: gstAmount };
    }
    return { igst: 0, cgst: gstAmount / 2, sgst: gstAmount / 2, total: gstAmount };
  },

  /**
   * Generate daily GST report data
   */
  async generateDailyReport(date: Date) {
    // Aggregate order items for the day and compute GST totals
    return {
      date: date.toISOString().split('T')[0],
      totalSales: 0,
      totalGst: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
    };
  },
};
