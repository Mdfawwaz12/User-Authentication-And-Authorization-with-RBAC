const { User } = require('../config/database');
const { Op } = require('sequelize');

const getUsers = async (req, res) => {
  const page = +req.query.page || 1;
  const limit = +req.query.limit || 10;
  const offset = (page - 1) * limit;
  const search = req.query.search || '';
  const whereCondition = search
      ? {
          name: {
            [Op.iLike]: `%${search}%`   // use Op.like if MySQL
          }
        }
      : {};

  const { count, rows } = await User.findAndCountAll({
    where: whereCondition,
    limit,
    offset,
    attributes: { exclude: ['password'] },
    order: [['createdAt', 'DESC']]
  });

  res.json({ users: rows, total: count, page, limit });
};

module.exports = { getUsers };
