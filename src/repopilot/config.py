from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Settings:
    repo_root: Path
    data_dir: Path
    ollama_host: str = "http://127.0.0.1:11434"
    ollama_model: str = "qwen2.5-coder:7b-instruct-q4_K_M"
    sandbox_image: str = "docker.io/library/alpine:latest"
    sandbox_network: str = "none"

    @property
    def db_path(self) -> Path:
        return self.data_dir / "repopilot.db"

    @classmethod
    def from_repo_root(cls, repo_root: Path | None = None) -> "Settings":
        root = (repo_root or Path.cwd()).resolve()
        return cls(repo_root=root, data_dir=root / ".repopilot")
