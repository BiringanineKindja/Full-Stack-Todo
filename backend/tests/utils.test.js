const { expect } = require('chai');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

describe('Utility Functions', () => {
  describe('Password Hashing', () => {
    it('should hash and verify passwords correctly', async () => {
      const password = 'TestPassword123!';
      const hash = await bcrypt.hash(password, 10);
      
      expect(hash).to.be.a('string');
      expect(hash).to.not.equal(password);
      
      const isMatch = await bcrypt.compare(password, hash);
      expect(isMatch).to.be.true;
    });

    it('should reject incorrect passwords', async () => {
      const password = 'TestPassword123!';
      const hash = await bcrypt.hash(password, 10);
      
      const isMatch = await bcrypt.compare('WrongPassword', hash);
      expect(isMatch).to.be.false;
    });
  });

  describe('JWT Tokens', () => {
    it('should generate and verify tokens', () => {
      const payload = { userId: '123', email: 'test@example.com' };
      const secret = 'test-secret';
      
      const token = jwt.sign(payload, secret, { expiresIn: '1h' });
      expect(token).to.be.a('string');
      
      const decoded = jwt.verify(token, secret);
      expect(decoded.userId).to.equal('123');
      expect(decoded.email).to.equal('test@example.com');
    });

    it('should handle token expiration', () => {
      const payload = { userId: '123' };
      const secret = 'test-secret';
      
      const token = jwt.sign(payload, secret, { expiresIn: '-1h' }); // Expired token
      
      expect(() => {
        jwt.verify(token, secret);
      }).to.throw(jwt.TokenExpiredError);
    });
  });

  describe('Date Validation', () => {
    it('should validate future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      
      expect(futureDate > new Date()).to.be.true;
    });

    it('should detect past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      
      expect(pastDate < new Date()).to.be.true;
    });
  });
});