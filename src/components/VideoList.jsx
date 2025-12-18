import React from "react";
import { Grid } from "@mui/material";
import VideoItem from "./VideoItem";

const VideoList = ({videos, onSelectVideo}) => {
    const listOfVideos = videos.map((video) => {
        return (
            <VideoItem  video={video} key={video.id.videoId} onSelectVideo={onSelectVideo}/>
        )
    })
return(
    <Grid container spacing={10}>
        {listOfVideos}
    </Grid>
)
}

export default VideoList;