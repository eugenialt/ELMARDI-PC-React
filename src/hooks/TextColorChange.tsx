
export const getTextColorForBackground = (backgroundColor: string): string => {
    // Преобразуем цвет фона в формат RGB
    const rgb = backgroundColor.match(/\d+/g);
    if (!rgb) return 'black'; // если не удалось получить цвет, возвращаем черный текст
  
    const r = parseInt(rgb[0], 10);
    const g = parseInt(rgb[1], 10);
    const b = parseInt(rgb[2], 10);
  
    // Вычисляем яркость фона
    const brightness = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  
    // Если яркость больше 0.5, выбираем черный цвет текста, иначе белый
    return brightness > 0.5 ? 'black' : 'white';
  };
  