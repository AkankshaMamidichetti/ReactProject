// import React from 'react'
// import './VideoPlayer.css'
// import video from '../../assets/7971025-uhd_3840_2160_24fps.mp4'
// const VideoPlayer = ({playState,setPlayState}) => {
//   return (
//     <div className={`videoplayer ${playState ?'':'hide'}`}>
//         <video src={video} autoPlay muted controls></video>
//     </div>
//   )
// }

// export default VideoPlayer
// import React from 'react'
// import './VideoPlayer.css'
// import video from '../../assets/7971025-uhd_3840_2160_24fps.mp4'

// const VideoPlayer = ({ playState, setPlayState }) => {
//   return (
//     <div className={`videoplayer ${playState ? '' : 'hide'}`}>
//         <video
//           src={video}
//           autoPlay
//           muted
//           controls
//           onClick={() => setPlayState(false)}
//         ></video>
//     </div>
//   )
// }

// export default VideoPlayer
import React from 'react'
import './VideoPlayer.css'
import video from '../../assets/7971025-uhd_3840_2160_24fps.mp4'

const VideoPlayer = ({ setPlayState }) => {
  return (
    <div className="videoplayer" onClick={() => setPlayState(false)}>
      <video
        src={video}
        autoPlay
        muted
        controls
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}

export default VideoPlayer


