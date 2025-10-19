const { expect } = require('chai');
const sinon = require('sinon');
const jwt = require('jsonwebtoken');
const { auth } = require('../middleware/auth');

describe('Middleware', () => {
  describe('Authentication Middleware', () => {
    let req, res, next;

    beforeEach(() => {
      req = {
        header: sinon.stub()
      };
      res = {
        status: sinon.stub().returnsThis(),
        json: sinon.stub()
      };
      next = sinon.stub();
    });

    it('should call next with user when valid token provided', async () => {
      const User = require('../models/User');
      const user = await User.create({
        email: 'middleware@example.com',
        password: 'Test123!@#',
        firstName: 'Middleware',
        lastName: 'Test'
      });

      const token = user.generateAuthToken();
      req.header.withArgs('Authorization').returns(`Bearer ${token}`);

      await auth(req, res, next);

      expect(next.calledOnce).to.be.true;
      expect(res.status.called).to.be.false;
      expect(req.user._id.toString()).to.equal(user._id.toString());
    });

    it('should return 401 when no token provided', async () => {
      req.header.withArgs('Authorization').returns(undefined);

      await auth(req, res, next);

      expect(res.status.calledWith(401)).to.be.true;
      expect(next.called).to.be.false;
    });

    it('should return 401 when invalid token provided', async () => {
      req.header.withArgs('Authorization').returns('Bearer invalid-token');

      await auth(req, res, next);

      expect(res.status.calledWith(401)).to.be.true;
      expect(next.called).to.be.false;
    });
  });
});