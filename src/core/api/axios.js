import axios from "axios";
const baseURL = process.env.REACT_APP_DEV_API_URL;
const instance = axios.create({
    baseURL: baseURL
})
export default instance