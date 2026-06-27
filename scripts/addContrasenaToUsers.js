require('dotenv').config();

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const addContrasenaToUsers = async () => {
  const queryInterface = sequelize.getQueryInterface();
  const table = await queryInterface.describeTable('users');

  if (!table.contrasena) {
    await queryInterface.addColumn('users', 'contrasena', {
      type: DataTypes.STRING,
      allowNull: true,
    });
  }

  await sequelize.query(
    'UPDATE users SET contrasena = passwordHash WHERE contrasena IS NULL OR contrasena = ""'
  );

  await queryInterface.changeColumn('users', 'contrasena', {
    type: DataTypes.STRING,
    allowNull: false,
  });
};

if (require.main === module) {
  addContrasenaToUsers()
    .then(() => {
      console.log('Columna contrasena agregada y sincronizada en users.');
      return sequelize.close();
    })
    .catch((error) => {
      console.error(error);
      return sequelize.close().finally(() => process.exit(1));
    });
}

module.exports = addContrasenaToUsers;
