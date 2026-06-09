const Department = require('../models/Department');

// @desc    Get all departments
// @route   GET /api/departments
// @access  Private
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find()
      .populate('headDoctor', 'name specialization')
      .sort({ name: 1 });

    // Count doctors in each department
    const User = require('../models/User');
    const departmentsWithCount = await Promise.all(
      departments.map(async (dept) => {
        const doctorCount = await User.countDocuments({ 
          role: 'doctor',
          specialization: dept.name 
        });
        return {
          ...dept.toObject(),
          doctorCount,
        };
      })
    );

    res.json(departmentsWithCount);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create department
// @route   POST /api/departments
// @access  Private (Admin only)
const createDepartment = async (req, res) => {
  try {
    const { name, description, headDoctor } = req.body;

    // Check if department exists
    const deptExists = await Department.findOne({ name });

    if (deptExists) {
      return res.status(400).json({ message: 'Department already exists' });
    }

    const department = await Department.create({
      name,
      description,
      headDoctor,
    });

    res.status(201).json({ 
      message: 'Department created successfully',
      department 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Private (Admin only)
const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    const { name, description, headDoctor } = req.body;

    department.name = name || department.name;
    department.description = description || department.description;
    department.headDoctor = headDoctor !== undefined ? headDoctor : department.headDoctor;

    const updatedDepartment = await department.save();

    res.json({ 
      message: 'Department updated successfully',
      department: updatedDepartment 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private (Admin only)
const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    await department.deleteOne();

    res.json({ message: 'Department deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
