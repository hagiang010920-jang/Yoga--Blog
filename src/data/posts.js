// Lấy tất cả bài viết trong src/pages/bai-viet, mới nhất trước
export function getPosts() {
  const files = import.meta.glob('../pages/bai-viet/*.md', { eager: true });
  return Object.values(files)
    .filter((p) => !p.frontmatter.draft)
    .sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date));
}
