import { notify_team_member, Urgency } from "../tools/notification_tools";

export abstract class BaseAgent {
  id: string;
  name: string;
  scope: string;
  tools: string[];

  constructor(name: string, scope: string, tools: string[] = []) {
    this.id = `AG-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    this.name = name;
    this.scope = scope;
    this.tools = tools;
  }

  // Ferramenta injetada na classe base
  notifyTeam(name: string, message: string, urgency: Urgency = 'MEDIUM') {
    return notify_team_member(name, message, urgency);
  }

  abstract execute(context: any, objective: string): Promise<any>;
}
