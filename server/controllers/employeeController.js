import Employee from "../models/Employee.js";
import bcrypt from "bcrypt";
import User from "../models/User.js";

// Get Employees
// GET /api/employees
export const getEmployees = async (req, res) => {
    try {
        const { department } = req.query;
        const dept = {};
        if (department) {
            dept.department = department;
        }
        const employees = await Employee.find(dept).sort({ createdAt: -1 }).populate("userId", "email role").lean();
        const result = employees.map((emp) => ({
            ...emp,
            id: emp._id.toString(),
            user: emp.userId ? { email: emp.userId.email, role: emp.userId.role } : null
        }))
        return res.json(result);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to fetch employees" })
    }
}

// Create Employee
// POST /api/employees
export const createEmployee = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, position, basicSalary, allowances, deductions, joinDate, password, role, bio, department } = req.body;
        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({
            email,
            password: hashed,
            role
        })
        const employee = await Employee.create({
            userId: user._id,
            firstName,
            lastName,
            email,
            phone,
            position,
            basicSalary: Number(basicSalary),
            allowances: Number(allowances),
            deductions: Number(deductions),
            joinDate: new Date(joinDate),
            bio,
            department: department || "Engineering"
        })
        return res.status(201).json({ success: true, employee })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: "Email already exists" });
        }
        console.error("Error: ", error);
        return res.status(500).json({ error: "Failed to create employee" });
    }
}

// Update Employee
// PUT /api/employees/:id
export const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, phone, position, basicSalary, allowances, deductions, employeeStatus, password, role, bio, department } = req.body;
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }
        await Employee.findByIdAndUpdate(id, {
            firstName,
            lastName,
            email,
            phone,
            position,
            basicSalary: Number(basicSalary),
            allowances: Number(allowances),
            deductions: Number(deductions),
            employeeStatus,
            bio,
            department: department || "Engineering"
        }, { runValidators: true })
        //Update User record
        const userUpdate = {
            email: email
        };
        if (role) {
            userUpdate.role = role;
        }
        if (password) {
            userUpdate.password = await bcrypt.hash(password, 10);
        }
        await User.findByIdAndUpdate(employee.userId, userUpdate)
        return res.json({ success: true })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: "Email already exists" });
        }
        return res.status(500).json({ error: "Failed to update employee" });
    }
}

// Delete Employee
// DELETE /api/employees/:id
export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({ error: "Employee not found" })
        }
        employee.isDeleted = true;
        employee.employeeStatus = "INACTIVE";
        await employee.save();
        return res.json({success: true});
    } catch (error) {
        return res.status(500).json({ error: "Failed to delete employee" });
    }
}