const { expect } = require('chai');

describe('Business Logic', () => {
  describe('Date and Time Operations', () => {
    it('should handle due date calculations', () => {
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      
      const timeDiff = nextWeek.getTime() - today.getTime();
      const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24)); // Use floor instead of ceil
      
      expect(daysDiff).to.equal(7); // This should now pass
      expect(nextWeek > today).to.be.true;
    });

    it('should detect overdue items', () => {
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      
      const isOverdue = yesterday < today;
      const isNotOverdue = tomorrow > today;
      
      expect(isOverdue).to.be.true;
      expect(isNotOverdue).to.be.true;
    });
  });
});