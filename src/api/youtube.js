import axios from "axios";

//allows access to youtube videos
export default axios.create({
    baseURL: "https://www.googleapis.com/youtube/v3",
})

/*
Go to https://console.cloud.google.com/home/dashboard
Enable api's and create credential
Copy API key
 */
