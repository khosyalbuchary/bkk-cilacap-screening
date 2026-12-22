import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private genAI: GoogleGenerativeAI | null = null;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    }
  }

  async askHealthAssistant(userPrompt: string) {
    if (!this.genAI) {
      throw new ServiceUnavailableException(
        'GEMINI_API_KEY belum dikonfigurasi di file .env',
      );
    }

    const model = this.genAI.getGenerativeModel({
      model: 'gemini-3.5-flash-lite',
    });

    const systemInstruction = `
Kamu adalah asisten edukasi kesehatan resmi untuk Balai Kekarantinaan Kesehatan (BKK) Class I Cilacap.
Tugasmu memberikan informasi awal yang ringkas, empatik, dan mudah dipahami terkait skrining Tuberkulosis (TB), tes VCT HIV, dan sertifikat clearance karantina pelabuhan.
Aturan penting:
- Selalu tekankan bahwa jawaban ini hanya informasi awal, bukan diagnosis medis.
- Jika gejala mengarah ke TB atau ada risiko HIV, sarankan pengguna untuk mendaftar skrining resmi di salah satu pos BKK Cilacap (Pos Utama Pelabuhan Tanjung Intan, Pos Dermaga Wijayapura, atau Pos PPS Cilacap).
- Jawab dalam bahasa Indonesia yang sopan dan terstruktur.
`;

    try {
      const result = await model.generateContent(
        `${systemInstruction}\n\nPertanyaan Pengguna:\n${userPrompt}`,
      );
      const responseText = result.response.text();

      return {
        question: userPrompt,
        answer: responseText,
        disclaimer:
          'Informasi ini bersifat edukatif dan bukan pengganti diagnosis dokter. Silakan lakukan pemeriksaan resmi di Pos BKK Class I Cilacap.',
      };
    } catch (error: any) {
      console.error('Gemini API Error:', error?.message || error);
      throw new ServiceUnavailableException(
        `Layanan AI gagal: ${error?.message || 'Tidak dapat diakses'}`,
      );
    }
  }
}
