import axios from "axios";

const checkStatusApi = axios.create(
    {
        baseURL: import.meta.env.VITE_API_URL,
    }
)

export default checkStatusApi;