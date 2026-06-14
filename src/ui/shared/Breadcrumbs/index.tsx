import { cn } from "@/app/utils/cn"
import { ChevronRightBreadCrumb } from "@/data/assets/vectors"
import { Link } from "react-router-dom"

type Crumb = {
  name: string
  link: string | null
  id: number
}

interface BreadcrumbProps {
  items: Crumb[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      className={cn("flex items-center space-x-1 text-sm", className)}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <div className="flex items-center space-x-1" key={item.id}>
            {index !== 0 && <span className="text-gray-500 text-14px400"><ChevronRightBreadCrumb /></span>}

            {item.link && !isLast ? (
              <Link
                to={item.link}
                className="text-gray-500 hover:underline"
              >
                {item.name}
              </Link>
            ) : (
              <span className="text-blue-500 text-14px400">{item.name}</span>
            )}
          </div>
        )
      })}
    </nav>
  )
}
