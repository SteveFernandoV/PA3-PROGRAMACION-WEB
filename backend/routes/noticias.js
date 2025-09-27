const express = require('express');
const router = express.Router();
const Noticia = require('../models/Noticia');

// GET todas las noticias
router.get('/', async (req, res) => {
  try {
    const noticias = await Noticia.find();
    res.json(noticias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET una noticia por id
router.get('/:id', async (req, res) => {
  try {
    const noticia = await Noticia.findById(req.params.id);
    if (!noticia) return res.status(404).json({ error: "Noticia no encontrada" });
    res.json(noticia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST crear noticia
router.post('/', async (req, res) => {
  try {
    const noticia = new Noticia(req.body);
    await noticia.save();
    res.json(noticia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT actualizar noticia
router.put('/:id', async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!noticia) return res.status(404).json({ error: "Noticia no encontrada" });
    res.json(noticia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE eliminar noticia
router.delete('/:id', async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndDelete(req.params.id);
    if (!noticia) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }
    res.json({ message: 'Noticia eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;


