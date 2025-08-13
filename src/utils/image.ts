// アップロードされた画像ファイルを public/images フォルダに保存する
import { writeFile } from "fs/promises"; // 非同期でファイルを書き込むための関数をインポート
import path from "path"; // ファイルパスを操作するためのユーティリティをインポート

export async function saveImage(file: File): Promise<string | null> {
  // 画像ファイルを保存する非同期関数を定義（保存成功ならパス、失敗なら null を返す）
  const buffer = Buffer.from(await file.arrayBuffer()); // File オブジェクトをバッファに変換（ファイル内容を読み込む）
  const fileName = `${Date.now()}_${file.name}`; // 一意のファイル名を生成（タイムスタンプ＋元のファイル名）
  const uploadDir = path.join(process.cwd(), "public/images"); // 保存先ディレクトリの絶対パスを生成（プロジェクトのルートから）

  try {
    const filePath = path.join(uploadDir, fileName); // 保存するファイルの完全なパスを生成
    await writeFile(filePath, buffer); // ファイルを指定のパスに書き込む
    return `/images/${fileName}`; // クライアントがアクセスできるパスを返す
  } catch (error) {
    console.error("画像保存エラー", error);
    return null; // エラーが発生した場合は null を返す
  }
}
