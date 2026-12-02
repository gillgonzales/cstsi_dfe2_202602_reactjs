import YouTube from 'react-youtube';
import { extractYouTubeId } from '../../utils/parseVideoUrls';
import videoThumb from "../../assets/img/videoThumb.webp?url"

const VideoCard = ({ url }) => {

    const videoId = extractYouTubeId(url);

    if (!videoId) return <p>URL de vídeo inválida.</p>;

    return <YouTube videoId={videoId} 
            style={{ backgroundImage: `url(${videoThumb})` }} 
            className='h-full w-full [&>div]:h-full [&>div]:w-full [&_iframe]:h-full [&_iframe]:w-full bg-contain bg-center bg-no-repeat'
        />
}

export default VideoCard

