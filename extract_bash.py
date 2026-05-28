import os, json, glob, re
from collections import Counter

projects_dir = os.path.expanduser('~/.claude/projects/')
jsonl_files = glob.glob(os.path.join(projects_dir, '**/*.jsonl'), recursive=True)
jsonl_files.sort(key=lambda f: os.path.getmtime(f), reverse=True)
jsonl_files = jsonl_files[:50]

print(f"Processing {len(jsonl_files)} JSONL files...")

def extract_command_pattern(cmd):
    cmd = cmd.strip()
    # Remove leading cd "..." && or cd '...' && prefixes
    cmd = re.sub(r'^cd\s+"[^"]*"\s*&&\s*', '', cmd)
    cmd = re.sub(r"^cd\s+'[^']*'\s*&&\s*", '', cmd)
    cmd = re.sub(r'^cd\s+\S+\s*&&\s*', '', cmd)
    tokens = cmd.split()
    if not tokens:
        return None
    first = tokens[0]
    first_base = os.path.basename(first).lower()
    # Remove .exe suffix for normalization
    if first_base.endswith('.exe'):
        first_base = first_base[:-4]
    trivial = {
        'ls', 'cd', 'cat', 'echo', 'pwd', 'mkdir', 'cp', 'mv', 'rm', 'touch',
        'head', 'tail', 'grep', 'find', 'wc', 'sort', 'uniq', 'which', 'type',
        'true', 'false', 'exit', 'clear', 'set', 'export', 'source', 'test',
        'read', 'printf', 'date', 'sleep', 'open', 'diff', 'ln', 'chmod', 'chown'
    }
    if first_base in trivial:
        return None
    # Check for subcommand (second token that looks like a subcommand, not a flag or path)
    if len(tokens) > 1:
        sub = tokens[1]
        if (not sub.startswith('-') and
            not sub.startswith('/') and
            not sub.startswith('.') and
            '=' not in sub and
            not sub.startswith('"') and
            not sub.startswith("'") and
            sub.replace('_', '').replace('-', '').isalpha()):
            pattern = first_base + ' ' + sub
        else:
            pattern = first_base
    else:
        pattern = first_base
    return pattern

commands = Counter()

def find_bash_calls(node):
    if isinstance(node, dict):
        if node.get('type') == 'tool_use' and node.get('name') == 'Bash':
            inp = node.get('input', {})
            if isinstance(inp, dict):
                cmd = inp.get('command', '')
                if cmd:
                    pat = extract_command_pattern(cmd)
                    if pat:
                        commands[pat] += 1
        for v in node.values():
            find_bash_calls(v)
    elif isinstance(node, list):
        for item in node:
            find_bash_calls(item)

for filepath in jsonl_files:
    try:
        with open(filepath, 'r', encoding='utf-8', errors='replace') as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    obj = json.loads(line)
                except Exception:
                    continue
                find_bash_calls(obj)
    except Exception:
        pass

print(f"Total unique patterns: {len(commands)}")
print()
print("Top 60 patterns by count:")
for pattern, count in commands.most_common(60):
    print(f"{count:5d}  {pattern}")
