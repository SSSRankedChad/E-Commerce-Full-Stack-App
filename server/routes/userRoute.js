const express = require('express');
const router = express.Router();
const userService = require('../services/userService.js');
const userServiceInstance = new userService();



module.exports = (app) => {

  app.use('/', router);

  router.get('/api/users/:userId', async (req, res, next) => {
    try {
      const { userId } = req.params;
      const response = await userServiceInstance.get({ id: userId });
      res.status(200).send(response);
    } catch (err) {
      next(err);
    }
  });


  router.put('/api/users/:userId', async (req, res, next) => {
    try {
      const { userId } = req.params;
      const { username, email, firstname, lastname, password, phone_num, zip, state, street_address, city, gender } = req.body;
      const response = await userServiceInstance.update({ id: userId, ...req.body });
      res.status(200).send(response);
    } catch (err) {
      next(err);
    }
  });

}

