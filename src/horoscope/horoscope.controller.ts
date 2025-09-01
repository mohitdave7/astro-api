// src/horoscope/horoscope.controller.ts
import { Controller, Get, Param } from '@nestjs/common';

@Controller('horoscope')
export class HoroscopeController {
  private horoscopes = {
    Aries: 'Today you will feel energetic and inspired.',
    Taurus: 'A good day to focus on finances.',
    Gemini: 'Communication will bring opportunities.',
    Cancer: 'Take care of your emotions today.',
    Leo: 'A time to shine in your career.',
    Virgo: 'Focus on health and balance.',
    Libra: 'Relationships will bring joy.',
    Scorpio: 'A secret might be revealed today.',
    Sagittarius: 'Adventure is waiting for you.',
    Capricorn: 'Hard work will pay off soon.',
    Aquarius: 'Innovation will bring success.',
    Pisces: 'Trust your intuition today.',
  };

  @Get(':name')
  getHoroscope(@Param('name') name: string) {
    return {
      rashi: name,
      message: this.horoscopes[name] || 'No data available',
    };
  }
}
