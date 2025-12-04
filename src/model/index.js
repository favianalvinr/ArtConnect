import User from "./user.js";
import Art from "./Art.js";

// Define associations
User.hasMany(Art, { foreignKey: "userId", as: "arts" });
Art.belongsTo(User, { foreignKey: "userId", as: "user" });

// Export models
export { User, Art };
