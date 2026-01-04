
import React, { useState } from 'react';
import { GeneratedPost, SocialPlatform } from '../types';
import { PLATFORM_ICONS, PLATFORM_COLORS } from '../constants';

interface PostCardProps {
  post: GeneratedPost;
  onDelete?: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullText = `${content}\n\n${post.hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-white rounded-2xl border-l-4 ${PLATFORM_COLORS[post.platform]} shadow-sm overflow-hidden hover:shadow-md transition-shadow`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl">
              {PLATFORM_ICONS[post.platform]}
            </div>
            <div>
              <h4 className="font-bold text-slate-800">{post.platform}</h4>
              <span className="text-xs text-slate-500">{post.tone} • {post.createdAt.toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <i className={`fas ${isEditing ? 'fa-save' : 'fa-pen'}`}></i>
            </button>
            {onDelete && (
              <button 
                onClick={() => onDelete(post.id)}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              >
                <i className="fas fa-trash-can"></i>
              </button>
            )}
          </div>
        </div>

        {isEditing ? (
          <textarea
            className="w-full h-40 p-4 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none text-slate-700 leading-relaxed"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        ) : (
          <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {post.hashtags.map((tag, idx) => (
            <span key={idx} className="text-indigo-600 font-medium text-sm hover:underline cursor-pointer">
              {tag.startsWith('#') ? tag : `#${tag}`}
            </span>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 flex gap-4">
          <button 
            onClick={handleCopy}
            className={`flex-1 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              copied ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`}></i>
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
            <i className="fas fa-share-nodes"></i>
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
