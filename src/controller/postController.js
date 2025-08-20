import express from 'express';
import User from '../model/userModel.js';

const postuser = (req, res) => {
    const { url, validity, shortcode } = req.body;
    try {
        const newUser = new User({ url, validity, shortcode });
        newUser.save()
        res.status(201).json({ shortlink:`https://hostname:post/${shortcode}`,expiry:Date.now() * 24 * 60 * 60 * 1000});
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
}

export default postuser;