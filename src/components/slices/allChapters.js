import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchUserData = createAsyncThunk(
    'userData/fetchUserData',
    async() => {
        const response = await axios.get("https://namyouth.info/api/national/chapter");
        return response.data;
    }
);