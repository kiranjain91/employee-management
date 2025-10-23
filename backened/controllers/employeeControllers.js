import Employee from "../models/employeeModel.js";
import cloudinary from "../utils/cloudinary.js";

export const createEmployee = async(req, res) =>{
try {
    const {name, email, position} = req.body;
    const result = await cloudinary.uploader.upload(req.file.path);
    const employees =  new  Employee({
        name,
        email,
        position,
        image : result.secure_url,
    });
    
await employees.save();
res.status(201).json ({message : "Employee created successfully", employees})

} catch (error) {
    res.status(500).json({message:"Server Error", error: error.message});

}};

export const getEmployees = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";

    const query = { name: { $regex: search, $options: "i" } };

    const total = await Employee.countDocuments(query);

    const employees = await Employee.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({ employees, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



export const getEmployeeById = async(req, res) =>
    {
try {
    const employee = await Employee.findById(req.params.id);
    res.json(employee);
} catch (error) {
    res.status(500).json({ error: error.message });
}
}

export const updateEmployee = async(req, res) => {
try {
    const {name, email, position} = req.body;

    let updatedData ={name, email, position}

    if(req.file)
    {
    const result = await cloudinary.uploader.upload(req.file.path);
    updatedData.image = result.secure_url;
    }

    const employee = await Employee.findByIdAndUpdate(req.params.id, updatedData, {new: true});
    res.json({employee, message: "Employee updated successfully"});
    
} catch (error) {
    res.status(500).json({error: error.message});
}
};

export const deleteById = async(req,res) =>{
 await Employee.findByIdAndDelete(req.params.id);
 res.json({message: "Employee deleted successfully"});

}