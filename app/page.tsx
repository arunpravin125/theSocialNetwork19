import { getPosts } from "@/actions/post.action";
import { getDbUserId } from "@/actions/user.actions";
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import WhoToFollow from "@/components/WhoToFollow";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";

export default async function Home() {

  const user = await currentUser()
  const dbUserId = await getDbUserId()
  const posts = await getPosts()
  if (!posts) return []
  console.log("posts", posts)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
      <div className="md:col-span-6 ">

        {user ? <CreatePost /> : null}
        <div className="space-y-6" >
          {posts?.map((post: any) => {
            return <PostCard post={post} key={post?.id} dbUserId={dbUserId} />
          })}

        </div>
      </div>

      <div className="hidden  md:block sticky top-20 lg:col-span-4">
        <WhoToFollow />
      </div>
    </div>
  );
}
