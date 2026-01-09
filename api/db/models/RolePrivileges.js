const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Roles"
  },
  permissions: {
    type: String,
    required: true
  },
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Users"
  }
}, {
  versionKey: false,
  timestamps: {
    createdAt: "created_at",
    updatedAt: "updated_at"
  }
});

class RolePrivileges extends mongoose.Model {
  // buraya custom method yazabilirsin
}

schema.loadClass(RolePrivileges);

module.exports = mongoose.model("RolePrivileges", schema);

    

