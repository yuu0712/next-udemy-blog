// Prisma クライアントをインポート（データベース操作用）
import { prisma } from "@/lib/prisma";

// 全ての公開済み投稿を取得する関数を定義
export async function getPosts() {
  // `published` が true の投稿を新しい順に取得し、著者名も含める
  return await prisma.post.findMany({
    where: {
      published: true, // 公開済みの投稿のみを対象
    },
    include: { author: { select: { name: true } } }, // 著者の名前を含める
    orderBy: { createdAt: "desc" }, // 作成日時の降順で並べ替え
  });
}

// 指定された ID の投稿を取得する関数を定義
export async function getPost(id: string) {
  // ID に一致する投稿を1件取得し、著者名も含める
  return await prisma.post.findUnique({
    where: { id }, // 指定された ID に一致する投稿を検索
    include: {
      author: {
        select: {
          name: true, // 著者の名前だけを取得
        },
      },
    },
  });
}

// 検索ワードに基づいて投稿を検索する関数を定義
export async function searchPosts(search: string) {
  // URI エンコードされた検索文字列をデコード
  const decodedSearch = decodeURIComponent(search);
  // 空白を正規化（複数空白→1つ、前後空白を削除）
  const normalizedSearch = decodedSearch.replace(/[\s ]+/g, " ").trim();
  // 単語ごとに分割し、空要素は除外
  const searchWords = normalizedSearch.split(" ").filter(Boolean);

  // 各単語ごとにタイトルまたは内容に含まれる条件を作成
  const filters = searchWords.map((word) => ({
    OR: [{ title: { contains: word } }, { content: { contains: word } }],
  }));

  // すべての単語に一致する投稿を取得（AND 検索）、著者名も含める
  return await prisma.post.findMany({
    where: {
      AND: filters, // 各単語がタイトルまたは内容に含まれている必要がある
    },
    include: { author: { select: { name: true } } }, // 著者の名前を含める
    orderBy: { createdAt: "desc" }, // 作成日時の降順で並べ替え
  });
}
