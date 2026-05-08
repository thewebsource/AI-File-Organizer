import { Request, Response } from "express";
import { FileOrganizerAgent } from "../agents/fileOrganizer.agent";
import { OrganizerService } from "../services/organizer.service";
import { Validator } from "../utils/validator";
import { OrganizeRequest } from "../types/file.types";

export class OrganizeController {
  private agent = new FileOrganizerAgent();
  private organizer = new OrganizerService();

  organize = async (req: Request, res: Response) => {
    const { directoryPath, dryRun = true }: OrganizeRequest = req.body;

    if (!(await Validator.validateDirectory(directoryPath))) {
      return res.status(400).json({ error: "Invalid directory path" });
    }

    try {
      const classifiedFiles = await this.agent.processDirectory(directoryPath);
      const result = await this.organizer.organize(
        directoryPath,
        classifiedFiles,
        dryRun
      );

      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}
