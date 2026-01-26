import React, { useEffect, useState } from 'react';
import { getCommentsByTicketId, createComment } from '../../api/comments';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { toast } from 'sonner';

const CommentSection = ({ ticketId }) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState('');
    const [isInternal, setIsInternal] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const { user } = useAuth();

    const fetchComments = async () => {
        try {
            const data = await getCommentsByTicketId(ticketId);
            // Handle both array and paginated response formats
            setComments(Array.isArray(data) ? data : (data.results || []));
        } catch (error) {
            console.error("Failed to fetch comments", error);
            toast.error("Could not load comments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (ticketId) {
            fetchComments();
        }
    }, [ticketId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setSubmitting(true);
        try {
            await createComment({
                ticket: ticketId,
                body: newComment,
                is_internal: isInternal
            });
            setNewComment('');
            setIsInternal(false);
            toast.success('Comment posted successfully');
            fetchComments(); // Refresh list
        } catch (error) {
            console.error("Failed to post comment", error);
            // Error handling via interceptor usually handles this, but we can be specific
            if (error.response?.data?.is_internal) {
                toast.error(error.response.data.is_internal[0]);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const isAgentOrAdmin = user?.role === 'AGENT' || user?.role === 'ADMIN';

    return (
        <div className="space-y-6 pt-6 border-t border-gray-100">
            <h3 className="text-xl font-semibold">Comments</h3>

            {loading ? (
                <div className="flex justify-center p-4">
                    <Spinner />
                </div>
            ) : (
                <div className="space-y-4">
                    {comments.length === 0 ? (
                        <p className="text-gray-500 italic">No comments yet.</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className={`p-4 rounded-lg border ${comment.is_internal ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-gray-900">{comment.author_name}</span>
                                        {comment.is_internal && (
                                            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full font-medium">Internal Note</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        {new Date(comment.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-gray-700 whitespace-pre-wrap">{comment.body}</p>
                            </div>
                        ))
                    )}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="comment" className="text-sm font-medium text-gray-700">Add a reply</label>
                    <textarea
                        id="comment"
                        className="flex min-h-[100px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Type your response here..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        required
                    />
                </div>

                {isAgentOrAdmin && (
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="internal"
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                            checked={isInternal}
                            onChange={(e) => setIsInternal(e.target.checked)}
                        />
                        <label htmlFor="internal" className="text-sm text-gray-700 font-medium">
                            Internal Note (Hidden from Requester)
                        </label>
                    </div>
                )}

                <div className="flex justify-end">
                    <Button type="submit" disabled={submitting}>
                        {submitting ? 'Posting...' : 'Post Reply'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default CommentSection;
