def get_path(data, path, default=None):
    """Get a value from a slash-separated path without traversing unrelated data."""
    for part in path.split("/"):
        if isinstance(data, dict):
            if part not in data:
                return default
            data = data[part]
        elif isinstance(data, (list, tuple)):
            try:
                data = data[int(part)]
            except (ValueError, IndexError):
                return default
        else:
            return default
    return data
