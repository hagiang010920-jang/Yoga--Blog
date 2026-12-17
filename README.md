# Jang ơi, Yoga gì chưa

Blog Yoga cá nhân, làm bằng [Astro](https://astro.build), đăng miễn phí trên Cloudflare Pages.

## Thêm bài viết mới
Tạo file mới trong `src/pages/bai-viet/`, ví dụ `ten-bai-viet.md` (tên file thành đường link):

```md
---
layout: ../../layouts/Post.astro
title: "Tiêu đề bài"
description: Mô tả ngắn hiện ở danh sách và Google.
date: 2026-12-20
readTime: 5
topics: [nguoi-moi, yoga-bau]   # xem danh sách trong src/data/topics.json
products: [tham-tpe, gach-yoga] # xem src/data/products.json
video: ABCxyz123                # (không bắt buộc) mã video YouTube
draft: false                    # true = chưa hiện lên trang
---

Nội dung bài viết...
```

## Gắn link sản phẩm (Shopee / TikTok Shop)
Mở `src/data/products.json`, dán link tiếp thị vào `links.shopee` hoặc `links.tiktok`.
Thêm sản phẩm mới bằng cách chép một khối `{ ... }` và đổi `id`.

## Thêm chủ đề mới
Thêm một dòng vào `src/data/topics.json`. Trang chủ đề tự được tạo.

## Chạy thử trên máy (không bắt buộc)
```
npm install
npm run dev
```

## Đăng lên Cloudflare Pages
Framework preset: **Astro** · Build command: `npm run build` · Output: `dist`
