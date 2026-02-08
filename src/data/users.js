let users = [];
let nextId = 1;

const getUsers = () => users;

const addUser = (user) => {
  user.id = nextId++;
  users.push(user);
  return user;
};

const findUserById = (id) => {
  return users.find((u) => u.id === id);
};

const findUserByEmail = (email) => {
  return users.find((u) => u.email === email);
};

const updateUser = (id, updatedData) => {
  const user = findUserById(id);
  if (!user) return null;

  Object.assign(user, updatedData);
  return user;
};

const deleteUser = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
};

module.exports = {
  getUsers,
  addUser,
  findUserById,
  findUserByEmail,
  updateUser,
  deleteUser
};
