# Vertex AI MCP Server 精简版 - 使用示例

## 快速开始

### 1. 配置环境变量

确保你的 `.env` 文件包含以下配置：

```env
# 使用 Vertex AI
AI_PROVIDER="vertex"
GOOGLE_CLOUD_PROJECT="your-project-id"
GOOGLE_CLOUD_LOCATION="us-central1"
VERTEX_MODEL_ID="gemini-2.5-flash-lite"
GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/credentials.json"

# 或者使用 Gemini API
AI_PROVIDER="gemini"
GEMINI_API_KEY="your-api-key"
GEMINI_MODEL_ID="gemini-2.5-flash-lite"
```

### 2. 启动服务器

```bash
# 构建项目
bun run build

# 运行精简版服务器
./build/index_minimal.js

# 或者使用检查器测试
bun run inspector-minimal
```

## 工具使用示例

### 1. 直接查询 (answer_query_direct)

使用模型内部知识回答问题，不进行网络搜索。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "answer_query_direct",
    "arguments": {
      "query": "什么是深度学习？"
    }
  }
}
```

**适用场景：**
- 基础概念解释
- 理论知识问答
- 不需要最新信息的查询

### 2. 网络搜索查询 (answer_query_websearch)

使用Google搜索结果增强回答，获取最新信息。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "answer_query_websearch",
    "arguments": {
      "query": "2024年最新的AI发展趋势"
    }
  }
}
```

**适用场景：**
- 时事新闻查询
- 最新技术动态
- 实时数据需求
- 市场分析

### 3. 保存直接查询结果 (save_answer_query_direct)

将直接查询的结果保存到文件。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "save_answer_query_direct",
    "arguments": {
      "query": "Python编程最佳实践",
      "output_path": "./guides/python_best_practices.md"
    }
  }
}
```

**适用场景：**
- 创建技术文档
- 生成学习笔记
- 保存知识总结

### 4. 保存网络搜索结果 (save_answer_query_websearch)

将网络搜索增强的回答保存到文件。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "save_answer_query_websearch",
    "arguments": {
      "query": "2024年人工智能行业报告",
      "output_path": "./reports/ai_industry_2024.md"
    }
  }
}
```

**适用场景：**
- 生成研究报告
- 创建市场分析文档
- 保存最新资讯总结

## 实际使用场景

### 场景1：技术学习

```bash
# 学习基础概念
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "answer_query_direct", "arguments": {"query": "解释什么是RESTful API"}}}' | ./build/index_minimal.js

# 了解最新技术趋势
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "answer_query_websearch", "arguments": {"query": "2024年前端开发框架对比"}}}' | ./build/index_minimal.js
```

### 场景2：研究报告生成

```bash
# 生成技术调研报告
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "save_answer_query_websearch", "arguments": {"query": "云计算市场现状与发展趋势", "output_path": "./research/cloud_computing_trends.md"}}}' | ./build/index_minimal.js
```

### 场景3：知识库构建

```bash
# 创建概念解释文档
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "save_answer_query_direct", "arguments": {"query": "微服务架构设计原则", "output_path": "./knowledge/microservices_principles.md"}}}' | ./build/index_minimal.js
```

## 配置优化建议

### 1. 模型选择

```env
# 快速响应，成本较低
VERTEX_MODEL_ID="gemini-2.5-flash-lite"

# 更高质量，响应较慢
VERTEX_MODEL_ID="gemini-1.5-pro"
```

### 2. 温度设置

```env
# 更准确，一致性更高
AI_TEMPERATURE="0.0"

# 更有创意，多样性更高
AI_TEMPERATURE="0.7"
```

### 3. 输出长度控制

```env
# 简短回答
AI_MAX_OUTPUT_TOKENS="2048"

# 详细回答
AI_MAX_OUTPUT_TOKENS="8192"
```

## 故障排除

### 常见问题

1. **环境变量未设置**
   ```
   Error: AI_PROVIDER is 'vertex' but GOOGLE_CLOUD_PROJECT environment variable is not set.
   ```
   解决：检查 `.env` 文件中的 `GOOGLE_CLOUD_PROJECT` 设置

2. **认证失败**
   ```
   Error initializing GoogleGenAI: Authentication failed
   ```
   解决：检查 `GOOGLE_APPLICATION_CREDENTIALS` 路径是否正确

3. **网络搜索失败**
   - 确保网络连接正常
   - 检查Google搜索API配额

### 调试模式

在开发环境中，你可以添加调试信息：

```typescript
// 在 src/index_minimal.ts 中添加
console.error(`[DEBUG] Tool called: ${toolName}`);
console.error(`[DEBUG] Arguments:`, JSON.stringify(args, null, 2));
```

## 性能优化

### 1. 批量处理

对于多个查询，考虑批量处理以提高效率。

### 2. 缓存策略

对于重复查询，可以实现简单的缓存机制。

### 3. 异步处理

利用Node.js的异步特性，避免阻塞操作。

## 扩展建议

如果需要更多功能，可以考虑：

1. 添加更多输出格式（JSON、XML等）
2. 实现查询历史记录
3. 添加用户认证机制
4. 集成更多搜索引擎

这个精简版专注于核心搜索功能，保持简单高效。如果需要完整功能，请使用原版服务器。