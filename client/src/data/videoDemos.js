// Project videos from https://www.youtube.com/@Pydinfinitysolutions
const demo = (videoId, name, tag, description, thumb = 'maxresdefault') => ({
  videoId,
  name,
  tag,
  description,
  url: `https://www.youtube.com/watch?v=${videoId}`,
  image: `https://i.ytimg.com/vi/${videoId}/${thumb}.jpg`
});

export const VIDEO_DEMOS = [
  demo(
    '48kBl9_ib9E',
    'Multimodal AI Intelligent Workspace',
    'Artificial Intelligence',
    'One workspace that reads documents, understands audio and speaks multiple languages. It summarises research, analyses data and forecasts trends, turning raw input into clear, actionable insight.',
    'hqdefault' // this video has no max-resolution thumbnail
  ),
  demo(
    'b7b0W9YaVAc',
    'Retail Management ERP',
    'ERP Software',
    'Run your whole retail business from one smart dashboard. Track sales, manage inventory and forecast demand, so every decision is backed by data instead of guesswork.'
  ),
  demo(
    'P_6lx3cQb70',
    'Enterprise RAG Solution',
    'AI Knowledge Retrieval',
    'Turn scattered business documents into instant, reliable answers. Hybrid search and context-aware AI find what your team needs, with secure access to company knowledge.'
  )
];
