import { createFileRoute } from '@tanstack/react-router'
// import { ArrowRight } from "lucide-react";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
// } from "@/components/ui/card";

const BlogsPage = () => {
  return (
      <main className="min-h-screen py-20">
      <div className="container mx-auto flex flex-col items-center gap-16 border-x border-red-500">
        <div className="text-center">
          <h2 className="mx-auto mb-6 text-3xl font-semibold text-pretty md:text-4xl lg:max-w-3xl">
           Blogs
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
            Discover the latest trends, tips, and best practices in modern web development. From UI components to design systems, stay updated with our expert insights.
          </p>
        </div>

        {/* <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blogs.map((blog) => (
            <Card
              key={blog.id}
              className="grid grid-rows-[auto_auto_1fr_auto] pt-0"
            >
              <div className="aspect-16/9 w-full">
                <a
                  href={blog.url}
                  target="_blank"
                  className="transition-opacity duration-200 fade-in hover:opacity-70"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover object-center"
                  />
                </a>
              </div>
              <CardHeader>
                <h3 className="text-lg font-semibold hover:underline md:text-xl">
                  <a href={blog.url} target="_blank">
                    {blog.title}
                  </a>
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{blog.summary}</p>
              </CardContent>
              <CardFooter>
                <a
                  href={blog.url}
                  target="_blank"
                  className="flex items-center text-foreground hover:underline"
                >
                  Read more
                  <ArrowRight className="ml-2 size-4" />
                </a>
              </CardFooter>
            </Card>
          ))}
        </div> */}
      </div>
    </main>
  )
}

export const Route = createFileRoute('/blogs')({ component: BlogsPage })

export default BlogsPage
