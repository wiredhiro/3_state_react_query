# React Query User List Example

このプロジェクトは **React Query（@tanstack/react-query）** を使用して、API からユーザーデータを取得し、ローディング状態・エラー状態・キャッシュ管理などを自動化するための学習用サンプルです。

## 📌 目的

- useQuery の基本的な使い方を理解する
- サーバーサイドデータ（Server State）の扱い方を学ぶ
- API 取得のためのローディング・エラーハンドリングを簡潔に管理する
- React Query のキャッシュ機能を体験する

---

## 🚀 使用技術

- React 18+
- TypeScript
- @tanstack/react-query
- Fetch API（モックデータ取得）

---

## 📁 ディレクトリ構成（簡易）

```
src/
 ├── App.tsx          // QueryClientProvider の設定
 ├── UserList.tsx      // useQuery によるデータ取得
 └── UserService.ts    // fetchUsers 関数（API ロジック）
```

---

## ▶ 実行方法

### ① 依存関係のインストール

```
npm install
```

### ② 開発サーバー起動

```
npm start
```

- ローカル: http://localhost:3000

---

## 🧠 React Query のポイント（このアプリで学べること）

- `QueryClient` と `QueryClientProvider` のセットアップ
- `useQuery` によるデータ取得とキャッシュ管理
- ローディング・エラー UI の実装
- データ取得ロジックの分離（UserService.ts）

---

## 📚 参考リンク

- React Query 公式: https://tanstack.com/query/latest
- React 公式: https://react.dev/

---

## 📄 ライセンス

This project is for learning purposes.
