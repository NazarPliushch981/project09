import React from 'react';

function CityInfo() {
  return (
    <div style={{ border: '2px dashed red', padding: '10px', margin: '10px', background: '#ffcccc' }}>
      <h2>Інформація</h2>
      <h3>Чорноморськ</h3>
      <p>Україна</p>
      <div>
        <p>Пам'ятки та красиві місця:</p>
      </div>
    </div>
  );
}

function BookInfo() {
  return (
    <div style={{ border: '2px dotted blue', padding: '10px', margin: '10px', background: '#ccffcc' }}>
      <h2>Улюблена книга</h2>
      <h3>Кобзар</h3>
      <p><b>Автор:</b> Шевченко</p>
      <p><b>Жанр:</b> Поезія</p>
      <p><b>Кількість сторінок:</b> 450</p>
      <div>
        <p><b>Рецензії:</b></p>
        <ul>
          <li>книга що описує душу народу!</li>
          <li>Класика української літератури</li>
        </ul>
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Мої завдання</h1>
      <CityInfo />
      <BookInfo />
    </div>
  );
}

export default App;
