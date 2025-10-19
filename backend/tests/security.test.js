const { expect } = require('chai');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

describe('Security Features', () => {
  describe('Password Security', () => {
    it('should hash passwords with bcrypt', async () => {
      const password = 'MySecurePassword123!';
      const saltRounds = 12;
      
      const hash = await bcrypt.hash(password, saltRounds);
      
      expect(hash).to.be.a('string');
      expect(hash).to.not.equal(password);
      expect(hash.length).to.be.greaterThan(50);
      
      const isMatch = await bcrypt.compare(password, hash);
      expect(isMatch).to.be.true;
      
      const isWrong = await bcrypt.compare('WrongPassword', hash);
      expect(isWrong).to.be.false;
    });

    it('should validate password strength', () => {
      const strongPassword = 'SecurePass123!';
      const weakPassword = '123';
      
      // Basic strength checks
      expect(strongPassword.length).to.be.at.least(8);
      expect(weakPassword.length).to.be.lessThan(8);
      
      // Pattern matching for password requirements
      const hasUpperCase = /[A-Z]/.test(strongPassword);
      const hasLowerCase = /[a-z]/.test(strongPassword);
      const hasNumbers = /\d/.test(strongPassword);
      const hasSpecialChar = /[@$!%*?&]/.test(strongPassword);
      
      expect(hasUpperCase).to.be.true;
      expect(hasLowerCase).to.be.true;
      expect(hasNumbers).to.be.true;
      expect(hasSpecialChar).to.be.true;
    });
  });

  describe('JWT Token Security', () => {
    it('should create and verify JWT tokens', () => {
      const payload = {
        userId: '507f1f77bcf86cd799439011',
        email: 'user@example.com',
        role: 'user'
      };
      const secret = 'super-secret-key';
      const options = { expiresIn: '24h' };
      
      const token = jwt.sign(payload, secret, options);
      
      expect(token).to.be.a('string');
      expect(token.split('.')).to.have.lengthOf(3); // JWT has 3 parts
      
      const decoded = jwt.verify(token, secret);
      expect(decoded.userId).to.equal(payload.userId);
      expect(decoded.email).to.equal(payload.email);
      expect(decoded.role).to.equal(payload.role);
      expect(decoded.exp).to.be.a('number');
      expect(decoded.iat).to.be.a('number');
    });

    it('should handle token expiration', () => {
      const payload = { userId: '123' };
      const secret = 'test-secret';
      
      // Create expired token
      const token = jwt.sign(payload, secret, { expiresIn: '-1s' });
      
      expect(() => {
        jwt.verify(token, secret);
      }).to.throw(jwt.TokenExpiredError);
    });

    it('should reject invalid tokens', () => {
      const invalidToken = 'invalid.token.here';
      const secret = 'test-secret';
      
      expect(() => {
        jwt.verify(invalidToken, secret);
      }).to.throw(jwt.JsonWebTokenError);
    });
  });

  describe('Input Validation', () => {
    it('should validate email format', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org'
      ];
      
      const invalidEmails = [
        'invalid',
        'missing@domain',
        '@domain.com',
        'spaces in@email.com'
      ];
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      validEmails.forEach(email => {
        expect(email).to.match(emailRegex);
      });
      
      invalidEmails.forEach(email => {
        expect(email).to.not.match(emailRegex);
      });
    });

    it('should validate object IDs', () => {
      const validObjectIds = [
        '507f1f77bcf86cd799439011',
        '5f8d0d55b54764421b7156c4',
        '1234567890abcdef12345678'
      ];
      
      const invalidObjectIds = [
        'invalid',
        '123',
        '5f8d0d55b54764421b7156c', // too short
        '5f8d0d55b54764421b7156c45' // too long
      ];
      
      const objectIdRegex = /^[0-9a-fA-F]{24}$/;
      
      validObjectIds.forEach(id => {
        expect(id).to.match(objectIdRegex);
      });
      
      invalidObjectIds.forEach(id => {
        expect(id).to.not.match(objectIdRegex);
      });
    });
  });
});