# Catalog rows: who makes and who routes each model

An extract of `cloud/models.json` in `rhobear75/rhobear-builds` at `562bceb` (2026-12-10 14:30Z), made for the
catalog mockup so `verify_sources.py` can check the page against it. Only the columns the page states: the name
the customer sees, the id they send, the vendor line, and the routes in order (the first is the one used).
No price and no setting is copied here; the page's prices come from the live buy page.

| Shown as | id | Vendor line | Routes |
|---|---|---|---|
| GLM 5.3 Flash | glm-5.3-flash | Z.ai | deepinfra, zai |
| RHOBEAR image generation (3 variations) | image-default | Black Forest Labs FLUX.2 Klein on RHOBEAR compute | imageWorker |
| 3D draft | asset-draft | RHOBEAR compute | assetWorker |
| 3D generation | asset-generate | RHOBEAR compute | assetWorker |
| Rho voice | rho-voice | Alibaba | voice |
| Gemma 3 4B | google/gemma-3-4b-it | Google (via DeepInfra) | deepinfra |
| Mistral Small 3.2 24B | mistralai/Mistral-Small-3.2-24B-Instruct-2506 | Mistral AI (via DeepInfra) | deepinfra |
| DeepSeek V4 Flash 0731 | deepseek-ai/DeepSeek-V4-Flash-0731 | DeepSeek (via DeepInfra) | deepinfra |
| DeepSeek V4.1 Flash | deepseek-ai/DeepSeek-V4.1-Flash | DeepSeek (via DeepInfra) | deepinfra |
| Qwen3 VL 30B | Qwen/Qwen3-VL-30B-A3B-Instruct | Alibaba Qwen (via DeepInfra) | deepinfra |
| Nemotron 3.5 Lightning | nvidia/NVIDIA-Nemotron-3.5-Lightning | NVIDIA (via DeepInfra) | deepinfra |
| Gemma 4 31B turbo | google/gemma-4-31B-it-turbo | Google (via DeepInfra) | deepinfra |
| DeepSeek V4 Pro | deepseek-ai/DeepSeek-V4-Pro | DeepSeek (via DeepInfra) | deepinfra |
| GLM 5.3 | zai-org/GLM-5.3 | Z.ai (via DeepInfra) | deepinfra |
| Kimi K3.1 Pro | moonshotai/Kimi-K3.1-Pro | Moonshot AI (via DeepInfra) | deepinfra |
