// 投稿取得・検索の関数をインポート
import { getPosts, searchPosts } from "@/lib/post";
// 投稿を表示するためのコンポーネントをインポート
import PostCard from "@/components/post/PostCard";
// 投稿データの型情報をインポート
import { Post } from "@/types/post";

// クエリパラメータの型を定義（検索ワードがオプション）
type SearchParams = {
  search?: string;
};

// 投稿一覧ページのコンポーネントを定義（searchParams を受け取る）
export default async function PostPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>; // searchParams は Promise 型として渡ってくる
}) {
  // searchParams の中身を非同期で解決
  const resolvedSearchParams = await searchParams;
  // search クエリが存在すればそれを使い、なければ空文字列に
  const query = resolvedSearchParams.search || "";
  // 検索クエリがある場合は検索関数を、ない場合は全件取得関数を呼び出す
  const posts = query
    ? ((await searchPosts(query)) as Post[]) // 検索結果を取得して型アサーション
    : ((await getPosts()) as Post[]); // 通常の投稿一覧を取得して型アサーション

  // JSX を返す（投稿カードをグリッドで表示）
  return (
    <>
      {/* レイアウト用のコンテナ（中央揃え、パディング） */}
      <div className="container mx-auto px-4 py-8">
        {/* レスポンシブなグリッドレイアウト：1〜3列に変化 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 投稿一覧をループで表示 */}
          {posts.map((post) => (
            // 各投稿を PostCard コンポーネントで表示、キーは投稿ID
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
