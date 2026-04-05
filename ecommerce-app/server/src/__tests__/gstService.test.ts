import { gstService } from '../services/gstService';

describe('GST Service', () => {
  describe('calculate', () => {
    it('should split CGST + SGST for intra-state', () => {
      const result = gstService.calculate(1000, 18, false);
      expect(result.cgst).toBe(90);
      expect(result.sgst).toBe(90);
      expect(result.igst).toBe(0);
      expect(result.total).toBe(180);
    });

    it('should calculate IGST for inter-state', () => {
      const result = gstService.calculate(1000, 18, true);
      expect(result.igst).toBe(180);
      expect(result.cgst).toBe(0);
      expect(result.sgst).toBe(0);
      expect(result.total).toBe(180);
    });

    it('should handle 5% GST rate', () => {
      const result = gstService.calculate(2000, 5, false);
      expect(result.total).toBe(100);
      expect(result.cgst).toBe(50);
      expect(result.sgst).toBe(50);
    });
  });
});
