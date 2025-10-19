const { expect } = require('chai');

describe('Simple Math Test', () => {
  it('should return 2 when 1 + 1', () => {
    expect(1 + 1).to.equal(2);
  });

  it('should return 4 when 2 * 2', () => {
    expect(2 * 2).to.equal(4);
  });
});