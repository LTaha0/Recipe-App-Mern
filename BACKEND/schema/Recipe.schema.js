import { model, Schema } from "mongoose";

const recipeSchema =new Schema({
  title: {
    type: String,
    required: true,
  },
  ingredients: {
    type: String,
    required: true,
  },
  instructions: {
    type: Array,
    required: true,
  },
  coverImage: {
    type: String,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Recipe = model("Recipe", recipeSchema);
export default Recipe;