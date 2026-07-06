import Router from "express";
import Recipe from "../schema/Recipe.schema.js";
import multer from "multer";
import {verifyToken} from "../middleware/auth.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.name +'-' + file.originalname;
    cb(null, filename)
}})

const upload = multer({ storage: storage })
const recipeRouter = Router();

recipeRouter.post('/',upload.single('coverImage'), verifyToken, async(req, res) => {
    let {title , ingredients, instructions} = req.body;
    if(!title || !ingredients || !instructions){
        return res.status(400).json({error: 'Please provide all required fields'});
    }
    const newRecipe = await Recipe.create({
        title,
        ingredients,
        instructions,
        coverImage: req.file ?.filename,
        createdBy: req.user._id
     });
    res.status(201).json(newRecipe);
});
recipeRouter.get('/', async(req, res) => {
    try {
        const recipes = await Recipe.find();
        res.status(200).json(recipes);
    }  catch (error) { 
        console.error('Error fetching recipes:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

recipeRouter.get('/:id', async(req, res) => {
    const { id } = req.params;
    try {
        const recipe = await Recipe.findById(id);
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }
        res.status(200).json(recipe);
    } catch (error) {
        console.error('Error fetching recipe:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
recipeRouter.put('/:id',upload.single('coverImage'), async(req, res) => {
    const { id } = req.params;
    const { title, ingredients, instructions } = req.body;
    try {
        const recipe = await Recipe.findByIdAndUpdate(id, { title, ingredients, instructions , coverImage: req.file ?.filename}, { new: true });
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }
        res.status(200).json(recipe);
    } catch (error) {
        console.error('Error updating recipe:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
recipeRouter.delete('/:id', async(req, res) => {
    const { id } = req.params;
    try {
        const recipe = await Recipe.findByIdAndDelete(id);
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }
        res.status(200).json({ message: 'Recipe deleted successfully' });
    } catch (error) {
        console.error('Error deleting recipe:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


export default recipeRouter;