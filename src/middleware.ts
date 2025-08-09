// NextAuth のメイン関数をインポート（認証機能を提供）
import NextAuth from "next-auth";

// 認証設定（authConfig）をインポート。前のコードで定義したもの
import { authConfig } from "./auth.config";

// NextAuth に設定を渡して初期化し、auth ミドルウェアをエクスポート
export default NextAuth(authConfig).auth;

// Next.js のミドルウェア設定を定義
export const config = {
  // matcher: ミドルウェアを適用するパスを指定
  // 以下の正規表現にマッチするすべてのリクエストに対して認証ミドルウェアが実行される
  // 除外されるのは api ルート、Next.js の静的ファイル、画像ファイル（.png）
  // つまり、通常のページルーティングにのみ認証を適用する
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
