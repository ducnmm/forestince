import { reportRepository } from '@/data/reportRepository'
import type { ReportSummary } from '@/domain/models'

export const reportService = {
  async getSummary(): Promise<ReportSummary> {
    return reportRepository.getReportSummary()
  },
}
