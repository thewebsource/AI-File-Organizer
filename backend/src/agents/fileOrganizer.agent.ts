import { ScannerService } from '../services/scanner.service';
import { RuleClassifierService } from '../services/ruleClassifier.service';
import { AIClassifierService } from '../services/aiClassifier.service';
import { ClassifiedFile, FileMetadata } from '../types/file.types';
import { Category } from '../constants/categories';

export class FileOrganizerAgent {
  private scanner = new ScannerService();
  private ruleClassifier = new RuleClassifierService();
  private aiClassifier = new AIClassifierService();

  async processDirectory(directoryPath: string): Promise<ClassifiedFile[]> {
    const files = await this.scanner.scanDirectory(directoryPath);
    const classifiedFiles: ClassifiedFile[] = [];

    for (const file of files) {

      let category: Category | null = this.ruleClassifier.classify(file);
      let reason: 'rule' | 'ai' = 'rule';

      if (!category) {
        category = await this.aiClassifier.classify(file);
        reason = 'ai';
      }

      classifiedFiles.push({
        ...file,
        category,
        reason,
      });
      
    }

    return classifiedFiles;
  }
}
