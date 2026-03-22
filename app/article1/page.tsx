import Image from "next/image";
import { Button } from "@/components/ui/button"

export default function Article1() {
  return (
   <div className="grid grid-cols-2 gap-4 border">
      <h1 className="text-3xl font-bold mb-4">Article 1</h1>
      {/* Height doet nog niks */}
      <Image src={"/article.png"} alt="Article 1" width={600} height={600} />
   </div>
  );
}
