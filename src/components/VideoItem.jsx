import React from "react";
import { Grid, Paper, Typography } from "@mui/material";

const VideoItem = ({video, onSelectVideo}) => {
    return (
        <Grid xs={12}>
            <Paper style={{display: "flex", alignItems: "center", cursor: "pointer"}} onClick={()=>onSelectVideo(video)}>
                <img style={{marginRight: "20px" }} alt="thumbnail" src={video.snippet.thumbnails.medium.url}/>
                <Typography  variant={"subtitle2"} >
                    <b>{video.snippet.title}</b>
                </Typography>
            </Paper>
        </Grid>
    )
}

export default VideoItem;