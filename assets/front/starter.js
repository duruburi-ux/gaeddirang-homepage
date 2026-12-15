// Shared opening prompts for the meeting, separate from the three private draft keys.
function sessionPrompt({e,n,isDuru}){
 if(!isDuru)return txt(e.intro)
   const first=[txt(prompts[0]),
    l('지난번 문장 끝에 한 줄을 더한다면, 어떤 장면이 이어질까요?','前回の文章に一行足すなら、次はどんな場面ですか？','If you added one line to your last piece, what scene would come next?'),
    l('천천히 다시 읽었을 때, 오래 머물고 싶은 문장은 어디인가요?','ゆっくり読み返して、しばらく立ち止まりたい一文はどこですか？','When you read slowly, which sentence makes you want to linger?'),
    l('지금까지 쓴 글을 한데 모은다면 어떤 제목을 붙이고 싶나요?','これまでの文章をまとめたら、どんな題名を付けたいですか？','What title would you give the pieces you have gathered?')]
   return first[n]||first[0]
}
