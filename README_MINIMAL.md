# Vertex AI MCP Server - 精简版

这是一个精简版的 Vertex AI MCP 服务器，只保留了最常用的web搜索相关功能，更容易触发和使用。

## 功能特性

精简版只包含4个核心工具：

1. **answer_query_websearch** - 使用网络搜索回答问题
2. **answer_query_direct** - 使用模型内部知识直接回答问题  
3. **save_answer_query_websearch** - 将网络搜索结果保存到文件
4. **save_answer_query_direct** - 将直接回答结果保存到文件

## 安装和使用

### 1. 构建项目
```bash
bun run build
```

### 2. 运行精简版服务器
```bash
# 直接运行
./build/index_minimal.js

# 或者使用 npx
npx vertex-ai-mcp-server-minimal

# 使用检查器测试
bun run inspector-minimal
```

### 3. 配置环境变量
确保你的 `.env` 文件包含必要的配置：
```env
# Vertex AI 配置
GOOGLE_APPLICATION_CREDENTIALS=path/to/your/credentials.json
VERTEX_AI_PROJECT_ID=your-project-id
VERTEX_AI_LOCATION=us-central1
VERTEX_AI_MODEL_ID=gemini-1.5-pro

# 或者使用 Gemini API
GEMINI_API_KEY=your-api-key
```

## 工具使用示例

### 1. 网络搜索查询
```json
{
  "name": "answer_query_websearch",
  "arguments": {
    "query": "最新的人工智能发展趋势"
  }
}
```

### 2. 直接查询
```json
{
  "name": "answer_query_direct", 
  "arguments": {
    "query": "解释什么是机器学习"
  }
}
```

### 3. 保存搜索结果
```json
{
  "name": "save_answer_query_websearch",
  "arguments": {
    "query": "2024年技术趋势",
    "output_path": "./reports/tech_trends_2024.md"
  }
}
```

### 4. 保存直接回答
```json
{
  "name": "save_answer_query_direct",
  "arguments": {
    "query": "Python编程最佳实践",
    "output_path": "./guides/python_best_practices.md"
  }
}
```

## 优势

- **轻量级**: 只包含核心搜索功能，启动更快
- **易用性**: 工具名称简洁，容易记忆和触发
- **专注性**: 专门针对查询和搜索场景优化
- **高效性**: 减少了不必要的功能，提高响应速度
- **易触发**: 工具名称短小精悍，更容易在对话中被触发

## 从完整版迁移

如果你之前使用完整版服务器，只需要：

1. 将 MCP 配置中的命令改为 `vertex-ai-mcp-server-minimal`
2. 更新工具调用，使用精简版的4个工具名称
3. 其他配置保持不变

## 故障排除

如果遇到问题，请检查：

1. 环境变量是否正确配置
2. Google Cloud 凭据是否有效
3. 网络连接是否正常
4. 工具参数是否符合要求

更多详细信息请参考主 README.md 文件。
## 工具
对比

| 工具名称 | 功能 | 触发难度 | 使用场景 |
|---------|------|----------|----------|
| `answer_query_websearch` | 网络搜索查询 | ⭐⭐⭐⭐⭐ | 获取最新信息 |
| `answer_query_direct` | 直接知识查询 | ⭐⭐⭐⭐⭐ | 基础概念解释 |
| `save_answer_query_websearch` | 保存搜索结果 | ⭐⭐⭐⭐ | 生成研究报告 |
| `save_answer_query_direct` | 保存直接回答 | ⭐⭐⭐⭐ | 创建知识文档 |

## 快速测试

构建并测试精简版服务器：

```bash
# 构建
bun run build

# 测试工具列表
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {}}' | ./build/index_minimal.js

# 测试直接查询
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "answer_query_direct", "arguments": {"query": "什么是人工智能？"}}}' | ./build/index_minimal.js

# 测试网络搜索
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "answer_query_websearch", "arguments": {"query": "2024年AI发展趋势"}}}' | ./build/index_minimal.js
```

## 相关文件

- `USAGE_EXAMPLES.md` - 详细使用示例和场景
- `mcp_config_example.json` - MCP客户端配置示例
- `src/index_minimal.ts` - 精简版服务器源码
- `src/tools/index_minimal.ts` - 精简版工具定义