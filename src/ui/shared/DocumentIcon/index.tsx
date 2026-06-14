// import PdfSVG from '@svg/pdf.svg?react'
// import MP4SVG from '@svg/mp4.svg?react'
// import ImageSVG from '@svg/empty_image_icon.svg?react'
// import FigSVG from '@svg/fig.svg?react'
import { DefaultFileIcon } from "@/data/assets/vectors";

import { DocumentIconType } from './document_icon.type'
//  fileFormat,
const DocumentIcon = ({ size }: DocumentIconType) => {
    // const icons = {
    //     pdf: DefaultFileIcon,
    //     // mp4: MP4SVG,
    //     // fig: FigSVG,
    //     // jpg: ImageSVG,
    //     // jpeg: ImageSVG,
    //     // png: ImageSVG,
    // }

    // const RenderIcon =fileFormat[icons] ||DefaultFileIcon
    const RenderIcon = DefaultFileIcon
    return <RenderIcon width={size} height={size} />
}

export default DocumentIcon