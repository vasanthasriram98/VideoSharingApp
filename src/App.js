
import { Grid } from '@mui/material';
import youtube from "./api/youtube";
import SearchBar from "./components/SearchBar";
import VideoDetail from "./components/VideoDetail";
import VideoList  from "./components/VideoList";
import {useState} from "react";

function App() {
    const [videos, setVideos] = useState([]);
    const [selectedVideo, setSelectedVideos] = useState({id: {}, snippet: {}});
    const onSelectVideo = (video) => {
        setSelectedVideos(video);
    }
  return (
    <div className="App">
      <Grid style={{justifyContent: 'center'}} container spacing={10}>
          <Grid item size={{ xs: 10, md: 10 }}>
              <Grid container spacing={10}>
                  <Grid item size={{ xs: 10, md: 10 }} style={{width: "100%"}}>
                      <SearchBar onSubmit={handleSubmit}/>
                  </Grid>
                  <Grid item size={{ xs: 10, md: 8 }}>
                      <VideoDetail selectedVideo={selectedVideo}/>
                  </Grid>
                  <Grid  item size={{ xs: 6, md: 4 }}>
                      <VideoList videos={videos} onSelectVideo={onSelectVideo}/>
                  </Grid>
              </Grid>
          </Grid>
      </Grid>
    </div>
  );

    async function handleSubmit(searchTerm) {
        const { data : { items: videos}} = await youtube.get('search', {
            params: {
                part: 'snippet',
                maxResults: 5,
                q: searchTerm,
                key: "AIzaSyBPjTgR1yZ-RD4r6yIQewod5nEx2YHCcaI",
            }
        })
        setVideos(videos);
        setSelectedVideos(videos[0]);
    }
}

export default App;
