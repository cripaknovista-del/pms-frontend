import axios from "axios";

export default axios.create({
    baseURL: "https://pms-backend-production-c098.up.railway.app/api"
});