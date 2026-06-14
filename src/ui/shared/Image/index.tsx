import { cn } from "@/app/utils/cn"
import { ImageType } from "./image.type"

const Image = ({ url, name, className }: ImageType) => {
    return (
        <div className={cn("size-full rounded-[10px] overflow-hidden ", className)}>
            <img className='size-full object-cover'
                src={url}
                alt={name} />
        </div>
    )
}
export default Image
