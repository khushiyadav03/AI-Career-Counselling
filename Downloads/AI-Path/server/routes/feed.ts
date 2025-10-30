import { RequestHandler } from "express";

export interface CreatePostRequest {
  content: string;
  type: "text" | "resource" | "achievement" | "question";
  tags?: string[];
  image?: string;
}

export const handleGetFeed: RequestHandler = async (_req, res) => {
  // TODO: Query database for user's feed
  // Filter posts from users they follow and recommendations
  const { SAMPLE_POSTS } = await import("../../shared/mockData");

  res.status(200).json({
    success: true,
    posts: SAMPLE_POSTS,
    totalPosts: SAMPLE_POSTS.length,
  });
};

export const handleCreatePost: RequestHandler = async (req, res) => {
  const { content, type, tags } = req.body as CreatePostRequest;

  if (!content || !type) {
    return res.status(400).json({
      success: false,
      error: "Content and type are required",
    });
  }

  const { SAMPLE_USERS } = await import("../../shared/mockData");

  // TODO: Save post to database
  const newPost = {
    id: `post_${Date.now()}`,
    author: SAMPLE_USERS.current_user,
    content,
    type,
    tags: tags || [],
    likes: 0,
    comments: 0,
    shares: 0,
    liked: false,
    createdAt: new Date().toISOString(),
  };

  res.status(201).json({
    success: true,
    post: newPost,
  });
};

export const handleLikePost: RequestHandler = (req, res) => {
  const { postId } = req.params;

  // TODO: Update like count in database
  res.status(200).json({
    success: true,
    postId,
    liked: true,
  });
};

export const handleCommentOnPost: RequestHandler = (req, res) => {
  const { postId } = req.params;
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({
      success: false,
      error: "Comment content is required",
    });
  }

  // TODO: Save comment to database
  const newComment = {
    id: `comment_${Date.now()}`,
    author: SAMPLE_USERS.current_user,
    content,
    createdAt: new Date().toISOString(),
    likes: 0,
  };

  res.status(201).json({
    success: true,
    comment: newComment,
    postId,
  });
};

export const handleGetPostComments: RequestHandler = (req, res) => {
  const { postId } = req.params;

  // TODO: Query database for post comments
  const post = SAMPLE_POSTS.find((p) => p.id === postId);

  res.status(200).json({
    success: true,
    postId,
    comments: post?.comments_data || [],
  });
};

export const handleSharePost: RequestHandler = (req, res) => {
  const { postId } = req.params;

  // TODO: Track share in database and create notification
  res.status(200).json({
    success: true,
    postId,
    shared: true,
  });
};
