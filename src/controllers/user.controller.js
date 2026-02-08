const userData = require("../data/users");

exports.createUser = async (req, res) => {
  try {
    const { name, email} = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email required" });
    }

    const existingUser = userData.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const newUser = userData.addUser({ name, email, phone });
    res.status(201).json({ success: true, data: newUser });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = userData.getUsers();
//     res.status(200).json({ success: true, data: users });
//   } catch {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

exports.getAllUsers = async (req, res) => {
  try {
    const { email } = req.query; // get email from query string
    let users = userData.getUsers();

    if (email) {
      users = users.filter(user => user.email === email);
    }

    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


exports.getUserById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = userData.findUserById(id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, data: user });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    if (email) {
      const existingUser = userData.findUserByEmail(email);
      if (existingUser && existingUser.id !== id) {
        return res.status(400).json({ success: false, message: "Email already exists" });
      }
    }

    const updatedUser = userData.updateUser(id, { name, email });

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, data: updatedUser });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = userData.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User deleted" });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
