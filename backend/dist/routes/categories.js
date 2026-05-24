"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Category_1 = require("../models/Category");
const router = (0, express_1.Router)();
const DEFAULT_CATEGORIES = [
    { name: 'Comida', icon: 'utensils', color: '#EF4444', type: 'expense' },
    { name: 'Transporte', icon: 'bus', color: '#F59E0B', type: 'expense' },
    { name: 'Hogar', icon: 'home', color: '#10B981', type: 'expense' },
    { name: 'Salud', icon: 'heart-pulse', color: '#EC4899', type: 'expense' },
    { name: 'Ocio', icon: 'gamepad-2', color: '#8B5CF6', type: 'expense' },
    { name: 'Suscripciones', icon: 'repeat', color: '#6366F1', type: 'expense' },
    { name: 'Ropa', icon: 'shirt', color: '#14B8A6', type: 'expense' },
    { name: 'Educación', icon: 'book-open', color: '#3B82F6', type: 'expense' },
    { name: 'Salario', icon: 'briefcase', color: '#10B981', type: 'income' },
    { name: 'Freelance', icon: 'laptop', color: '#6366F1', type: 'income' },
    { name: 'Inversiones', icon: 'trending-up', color: '#8B5CF6', type: 'income' },
    { name: 'Otros', icon: 'more-horizontal', color: '#6B7280', type: 'expense' },
];
router.get('/', async (req, res) => {
    const existing = await Category_1.Category.find({ deviceId: req.deviceId }).sort({ sortOrder: 1 });
    if (existing.length === 0) {
        const defaults = DEFAULT_CATEGORIES.map((c, i) => ({ ...c, deviceId: req.deviceId, sortOrder: i, isDefault: true }));
        await Category_1.Category.insertMany(defaults);
        const categories = await Category_1.Category.find({ deviceId: req.deviceId }).sort({ sortOrder: 1 });
        res.json({ categories });
        return;
    }
    res.json({ categories: existing });
});
router.post('/', async (req, res) => {
    const category = await Category_1.Category.create({ ...req.body, deviceId: req.deviceId });
    res.status(201).json({ category });
});
router.put('/:id', async (req, res) => {
    const category = await Category_1.Category.findOneAndUpdate({ _id: req.params.id, deviceId: req.deviceId }, req.body, { new: true });
    if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
    }
    res.json({ category });
});
router.delete('/:id', async (req, res) => {
    const category = await Category_1.Category.findOneAndDelete({ _id: req.params.id, deviceId: req.deviceId });
    if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
    }
    res.json({ success: true });
});
exports.default = router;
//# sourceMappingURL=categories.js.map