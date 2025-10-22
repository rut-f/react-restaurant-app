import React, { FC } from 'react';
import './Home.scss';

interface HomeProps { }

const Home: FC<HomeProps> = () => {
  return <div className="home-page">
    <div className="home-box">
      <h1>ברוכים הבאים למסעדה החלבית</h1>
      <p>
        ברוכים הבאים! כאן תמצאו תפריט עשיר, עיצוב מוקפד, וחווית אוכל בלתי נשכחת.
      </p>
      <p>
        התפריט שלנו כולל מנות איטלקיות, קינוחים טריים וקפה איכותי באווירה
        אירופאית קסומה. אנו מזמינים אתכם ליהנות מכל רגע – בין אם זה בוקר של קפה,
        ארוחת צהריים משפחתית או ערב חוויתי.
      </p>
    </div>
  </div>
}

export default Home;
