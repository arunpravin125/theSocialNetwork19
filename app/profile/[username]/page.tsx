import {
  getProfileByUsername,
  getUserLikedPosts,
  getUserPosts,
  isFollowing,
} from "@/actions/profile.action";

import type { Metadata } from "next";
// import { notFound } from "next/navigation";
import ProfilePageClient from "./ProfilePageClient";
import NotFound from "./not.found";

type Props = {
  params: Promise<{
    username: NonNullable<string>;
  }>;
};

type ProfileResult = Awaited<ReturnType<typeof getProfileByUsername>>;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { username } = await params;

  const user: ProfileResult = await getProfileByUsername(username);

  console.log("userProfile", user);

  if (!user) {
    return {
      title: "Profile",
      description: "Profile not found",
    };
  }

  return {
    title: user.name ?? user.username ?? "Profile",
    description:
      user.bio ?? `Check out ${user.username}'s profile`,
  };
}

export default async function ProfilePage({
  params,
}: Props) {
  const { username } = await params;

  console.log("username", username);

  const user = await getProfileByUsername(username);

  if (!user) {
    return <NotFound />;
  }

  const [posts, likedPosts, isCurrentUserFollowing] =
    await Promise.all([
      getUserPosts(user.id),
      getUserLikedPosts(user.id),
      isFollowing(user.id),
    ]);

  return (
    <ProfilePageClient
      user={user}
      posts={posts}
      likedPosts={likedPosts}
      isFollowing={isCurrentUserFollowing}
    />
  );
}

// import {
//   getProfileByUsername,
//   getUserLikedPosts,
//   getUserPosts,
//   isFollowing,
// } from "@/actions/profile.action";
// import { notFound } from "next/navigation";
// import ProfilePageClient from "./ProfilePageClient";

// export async function generateMetadata({ params }: { params: { username: string } }) {
//   const user = await getProfileByUsername(params.username);
//   if (!user) return;

//   return {
//     title: `${user.name ?? user.username}`,
//     description: user.bio || `Check out ${user.username}'s profile.`,
//   };
// }

// async function ProfilePageServer({ params }: { params: { username: string } }) {
//   const user = await getProfileByUsername(params.username);

//   if (!user) notFound();

//   const [posts, likedPosts, isCurrentUserFollowing] = await Promise.all([
//     getUserPosts(user.id),
//     getUserLikedPosts(user.id),
//     isFollowing(user.id),
//   ]);

//   return (
//     <ProfilePageClient
//       user={user}
//       posts={posts}
//       likedPosts={likedPosts}
//       isFollowing={isCurrentUserFollowing}
//     />
//   );
// }
// export default ProfilePageServer;