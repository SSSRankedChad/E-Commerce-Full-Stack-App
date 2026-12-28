const db = require('../../db');
const pgp = require('pg-promise')({ capSQL: true });


module.exports = class userModel {

  async createUser(data) {
    try {
      const statement = pgp.helpers.insert(data, null, 'users') + 'RETURNING *';
      const results = await db.query(statement);
      if (results.rows?.length) {
        return results.rows[0];
      }
      return null;
    } catch (err) {
      throw new Error(err)
    }
  }

  async findUserById(userId) {
    try {
      const statement = `SELECT * FROM users WHERE id = $1`;
      const values = [userId];
      const results = await db.query(statement, values);
      if (results.rows?.length) {
        return results.rows[0];
      }
      return null;
    } catch (err) {
      throw new Error(err);
    }
  }

  async updateUser(data) {
    try {
      const { id, ...userProfile } = data;
      const condition = pgp.as.format('WHERE id = $1 RETURNING *', [id]);
      const statement = pgp.helpers.update(userProfile, null, 'users') + condition;
      const results = await db.query(statement);

      if (results.rows?.length) {
        return results.rows[0];
      }
      return null;
    } catch (err) {
      throw new Error(err);
    }
  }

  async findUserByEmail(email) {
    try {
      const statement = `SELECT * FROM users WHERE email = $1`;
      const values = [email];
      const results = await db.query(statement, values);
      if (results.rows?.length) {
        return results.rows[0];
      }
      return null;
    } catch (err) {
      throw new Error(err);
    }
  }
}
