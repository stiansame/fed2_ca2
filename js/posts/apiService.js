import { apiGet } from "../api/getAPI.js";
import { PROFILES } from "../api/apiEndpoints.js";
import { apiPut } from "../api/putAPI.js";
import { apiPost } from "../api/postAPI.js";
import { apiDelete } from "../api/deleteAPI.js";

/**
 * Fetches a single post including its author, comments and reactions.
 *
 * @param {string|number} postId - ID of the post to fetch.
 * @returns {Promise<object>} The post data.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function fetchPost(postId) {
  try {
    const response = await apiGet(`/social/posts/${postId}`, {
      _author: true,
      _comments: true,
      _reactions: true,
    });

    return response.data;
  } catch (error) {
    console.error("Failed to fetch post:", error);
    throw error;
  }
}

/**
 * Fetches a profile including its followers.
 *
 * @param {string} profileName - Name of the profile.
 * @returns {Promise<object>} The profile data.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function fetchProfileData(profileName) {
  try {
    const response = await apiGet(`${PROFILES}/${profileName}`, {
      _followers: true,
    });

    return response.data;
  } catch (error) {
    console.error("Failed to fetch profile data:", error);
    throw error;
  }
}

/**
 * Fetches the comments of a post, newest first.
 *
 * @param {string|number} postId - ID of the post.
 * @returns {Promise<Array<object>>} The comments sorted by creation date, newest first (empty if none).
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function fetchComments(postId) {
  try {
    const response = await apiGet(`/social/posts/${postId}`, {
      _author: true,
      _comments: true,
      sort: "created",
      sortOrder: "desc",
    });

    const comments = response.data.comments || [];
    const sortedComments = comments.sort(
      (a, b) => new Date(b.created) - new Date(a.created),
    );
    return sortedComments;
  } catch (error) {
    console.error("Failed to fetch comments:", error);
    throw error;
  }
}
/**
 * Reads the edit-post form (title, content, comma-separated tags, image URL) and saves it to the post.
 * Does nothing if the edit form or its update button is not on the page.
 *
 * @param {string|number} postID - ID of the post to update.
 * @returns {Promise<void>} Resolves when the post has been updated.
 * @throws {Error} If the update request fails (the error is also logged).
 */
export async function updatePost(postID) {
  const updateBtn = document.getElementById("updatePostBtn");
  const updateForm = document.getElementById("editPostForm");

  if (!updateBtn || !updateForm) return;

  //get fields to update
  const titleInput = document.getElementById("editTitle");
  const contentInput = document.getElementById("editContent");
  const tagsInput = document.getElementById("editTags");
  const postImgUrlInput = document.getElementById("editPostImageUrl");

  try {
    const updatedPost = {
      title: titleInput.value,
      body: contentInput.value,
      tags: tagsInput.value.split(",").map((tag) => tag.trim()),
      media: {
        url: postImgUrlInput.value,
      },
    };

    await apiPut(`/social/posts/${postID}`, updatedPost);
  } catch (error) {
    console.error("There was an error:", error);
    throw error;
  }
}

/**
 * Fetches all posts made by a profile, newest first.
 *
 * @param {string} userName - Name of the profile.
 * @returns {Promise<Array<object>>} The profile's posts.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function fetchPostsByProfile(userName) {
  try {
    const response = await apiGet(`${PROFILES}/${userName}/posts`, {
      _author: true,
      _reactions: true,
      sort: "created",
      sortOrder: "desc",
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch posts bt profile", error);
    throw error;
  }
}

/**
 * Posts a comment on a post, or a reply when replyToId is given.
 *
 * @param {string|number} postId - ID of the post.
 * @param {number|null} [replyToId=null] - ID of the comment to reply to, or null for a top-level comment.
 * @param {string} contentValue - The comment text.
 * @returns {Promise<void>} Resolves when the comment has been posted.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function postComment(postId, replyToId = null, contentValue) {
  try {
    const body = contentValue;
    const newComment = {
      body: body,
      replyToId: replyToId,
    };

    // Post it
    await apiPost(`/social/posts/${postId}/comment`, newComment);
  } catch (error) {
    console.error("Failed to post comment", error);
    throw error;
  }
}

/**
 * Deletes a comment from a post.
 *
 * @param {string|number} postId - ID of the post the comment belongs to.
 * @param {string|number} commentId - ID of the comment to delete.
 * @returns {Promise<void>} Resolves when the comment has been deleted.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function deleteComment(postId, commentId) {
  try {
    await apiDelete(`/social/posts/${postId}/comment/${commentId}`);
  } catch (error) {
    console.error("Failed to delete comment", error);
    throw error;
  }
}

/**
 * Deletes a post.
 *
 * @param {string|number} postId - ID of the post to delete.
 * @returns {Promise<void>} Resolves when the post has been deleted.
 * @throws {Error} If the request fails (the error is also logged).
 */
export async function deletePost(postId) {
  try {
    await apiDelete(`/social/posts/${postId}`);
  } catch (error) {
    console.error("Failed to delete post", error);
    throw error;
  }
}
