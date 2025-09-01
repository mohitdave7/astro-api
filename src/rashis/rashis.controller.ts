// src/rashis/rashis.controller.ts
import { Controller, Get, Param } from '@nestjs/common';

@Controller('rashis')
export class RashisController {
  private rashis = [
    { id: 1, name: 'Aries', date: 'Mar 21 - Apr 19', element: 'Fire' },
    { id: 2, name: 'Taurus', date: 'Apr 20 - May 20', element: 'Earth' },
    { id: 3, name: 'Gemini', date: 'May 21 - Jun 20', element: 'Air' },
    { id: 4, name: 'Cancer', date: 'Jun 21 - Jul 22', element: 'Water' },
    { id: 5, name: 'Leo', date: 'Jul 23 - Aug 22', element: 'Fire' },
    { id: 6, name: 'Virgo', date: 'Aug 23 - Sep 22', element: 'Earth' },
    { id: 7, name: 'Libra', date: 'Sep 23 - Oct 22', element: 'Air' },
    { id: 8, name: 'Scorpio', date: 'Oct 23 - Nov 21', element: 'Water' },
    { id: 9, name: 'Sagittarius', date: 'Nov 22 - Dec 21', element: 'Fire' },
    { id: 10, name: 'Capricorn', date: 'Dec 22 - Jan 19', element: 'Earth' },
    { id: 11, name: 'Aquarius', date: 'Jan 20 - Feb 18', element: 'Air' },
    { id: 12, name: 'Pisces', date: 'Feb 19 - Mar 20', element: 'Water' },
  ];

  @Get()
  getAllRashis() {
    return this.rashis;
  }

  @Get(':id')
  getRashi(@Param('id') id: string) {
    return this.rashis.find((r) => r.id === +id);
  }
}
