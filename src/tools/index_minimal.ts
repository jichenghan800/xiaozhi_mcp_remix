import { ToolDefinition } from "./tool_definition.js";
import { answerQueryWebsearchTool } from "./answer_query_websearch.js";
import { answerQueryDirectTool } from "./answer_query_direct.js";
import { saveAnswerQueryDirectTool } from "./save_answer_query_direct.js";
import { saveAnswerQueryWebsearchTool } from "./save_answer_query_websearch.js";

// 精简版工具集 - 只保留最常用的web搜索相关功能
export const allTools: ToolDefinition[] = [
    // 核心查询工具
    answerQueryWebsearchTool,
    answerQueryDirectTool,
    // 保存查询结果工具
    saveAnswerQueryDirectTool,
    saveAnswerQueryWebsearchTool,
];

// Create a map for easy lookup
export const toolMap = new Map<string, ToolDefinition>(
    allTools.map(tool => [tool.name, tool])
);