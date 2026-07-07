export const getUsers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    
    const offset = (page - 1) * limit;

    const [users] = await db.query(
      "SELECT * FROM users ORDER BY id ASC LIMIT ? OFFSET ?",
      [limit, offset]
    );

    //LIMIT = number of rows per page to show 

    // OFFSET = how many rows to skip

    const [[{ total }]] = await db.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const totalPages = Math.ceil(total / limit);

    res.json({
      users,
      currentPage: page,
      totalPages,
      totalUsers: total
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};


/////////////// in mongo db ////////////

// Example: GET /users?page=1&limit=10

export const getUsers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const users = await User.find()
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments();
    const totalPages = Math.ceil(totalUsers / limit);

    res.json({
      users,
      totalPages,
      currentPage: page,
      totalUsers
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
