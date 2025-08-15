import React from 'react'
import { ReactLenis} from 'lenis/react'

const page = () => {
  return (
    <>
        <ReactLenis root/>
        <div className="page-container">
            <div className="archive">
                <img src="image-1.jpg" alt="image-1" />
                <img src="image-2.jpg" alt="image-2" />
                <img src="image-3.jpg" alt="image-3" />
                <img src="image-4.jpg" alt="image-4" />
            </div>
        </div>
    </>
  )
}

export default page