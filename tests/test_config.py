from pathlib import Path

from repopilot.config import Settings


def test_settings_defaults_and_paths(tmp_path: Path) -> None:
    settings = Settings.from_repo_root(tmp_path)

    assert settings.repo_root == tmp_path.resolve()
    assert settings.data_dir == tmp_path.resolve() / ".repopilot"
    assert settings.db_path == tmp_path.resolve() / ".repopilot" / "repopilot.db"
    assert settings.ollama_host == "http://127.0.0.1:11434"
    assert settings.sandbox_network == "none"
