import { MongoClient, type Db } from "mongodb";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB Atlas 데이터베이스를 반환합니다.
 * MONGODB_URI 가 설정되지 않았으면 null 을 반환해, DB 없이도 페이지는 동작합니다.
 */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  // 개발 모드의 핫 리로드 때 연결이 계속 늘어나지 않도록 전역에 캐시
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  const client = await globalForMongo._mongoClientPromise;
  return client.db(process.env.MONGODB_DB ?? "linknamu");
}
