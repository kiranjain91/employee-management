import express from "express";
import multer from "multer";

import{
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteById,}
from "../controllers/employeeControllers.js";

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('image'), createEmployee);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.put('/:id', upload.single('image'), updateEmployee);
router.delete('/:id', deleteById);


export default router;