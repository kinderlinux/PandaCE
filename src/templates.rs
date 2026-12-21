use std::path::Path;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Template {
    pub name: &'static str,
    pub ext: &'static str,
    pub badge: &'static str,
    pub content: &'static str,
}

pub const TEMPLATES: &[Template] = &[
    Template {
        name: "Plain Text",
        ext: "txt",
        badge: "TXT",
        content: "Star PandaCE on GitHub\n",
    },
    Template {
        name: "Python",
        ext: "py",
        badge: "PY",
        content: "# Star PandaCE on GitHub\n\ndef main() -> None:\n    print(\"Hello from PandaCE\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
    },
    Template {
        name: "Rust",
        ext: "rs",
        badge: "RS",
        content: "// Star PandaCE on GitHub\n\nfn main() {\n    println!(\"Hello from PandaCE\");\n}\n",
    },
    Template {
        name: "JavaScript",
        ext: "js",
        badge: "JS",
        content: "// Star PandaCE on GitHub\n\nconsole.log(\"Hello from PandaCE\");\n",
    },
    Template {
        name: "TypeScript",
        ext: "ts",
        badge: "TS",
        content: "// Star PandaCE on GitHub\n\nconst greeting: string = \"Hello from PandaCE\";\nconsole.log(greeting);\n",
    },
    Template {
        name: "HTML",
        ext: "html",
        badge: "HTM",
        content: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>PandaCE</title>\n</head>\n<body>\n  <p>Star PandaCE on GitHub</p>\n</body>\n</html>\n",
    },
    Template {
        name: "CSS",
        ext: "css",
        badge: "CSS",
        content: "/* Star PandaCE on GitHub */\n\nbody {\n  font-family: sans-serif;\n  margin: 0;\n}\n",
    },
    Template {
        name: "JSON",
        ext: "json",
        badge: "JSN",
        content: "{\n  \"message\": \"Star PandaCE on GitHub\"\n}\n",
    },
    Template {
        name: "TOML",
        ext: "toml",
        badge: "TML",
        content: "# Star PandaCE on GitHub\n\n[app]\nname = \"PandaCE\"\n",
    },
    Template {
        name: "YAML",
        ext: "yaml",
        badge: "YML",
        content: "# Star PandaCE on GitHub\n\napp:\n  name: PandaCE\n",
    },
    Template {
        name: "Markdown",
        ext: "md",
        badge: "MD",
        content: "# New Document\n\nStar PandaCE on GitHub\n",
    },
    Template {
        name: "C",
        ext: "c",
        badge: "C",
        content: "/* Star PandaCE on GitHub */\n#include <stdio.h>\n\nint main(void) {\n    puts(\"Hello from PandaCE\");\n    return 0;\n}\n",
    },
    Template {
        name: "C++",
        ext: "cpp",
        badge: "C++",
        content: "// Star PandaCE on GitHub\n#include <iostream>\n\nint main() {\n    std::cout << \"Hello from PandaCE\\n\";\n    return 0;\n}\n",
    },
    Template {
        name: "Java",
        ext: "java",
        badge: "JAV",
        content: "// Star PandaCE on GitHub\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from PandaCE\");\n    }\n}\n",
    },
    Template {
        name: "Go",
        ext: "go",
        badge: "GO",
        content: "// Star PandaCE on GitHub\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Hello from PandaCE\")\n}\n",
    },
    Template {
        name: "PHP",
        ext: "php",
        badge: "PHP",
        content: "<?php\n// Star PandaCE on GitHub\n\necho \"Hello from PandaCE\\n\";\n",
    },
    Template {
        name: "Ruby",
        ext: "rb",
        badge: "RB",
        content: "# Star PandaCE on GitHub\n\nputs \"Hello from PandaCE\"\n",
    },
    Template {
        name: "Bash",
        ext: "sh",
        badge: "SH",
        content: "#!/usr/bin/env bash\n# Star PandaCE on GitHub\n\necho \"Hello from PandaCE\"\n",
    },
    Template {
        name: "Lua",
        ext: "lua",
        badge: "LUA",
        content: "-- Star PandaCE on GitHub\n\nprint(\"Hello from PandaCE\")\n",
    },
    Template {
        name: "ASM",
        ext: "asm",
        badge: "ASM",
        content: "; Star PandaCE on GitHub\nsection .text\nglobal _start\n\n_start:\n    mov eax, 60\n    xor edi, edi\n    syscall\n",
    },
];

pub fn language_from_path(path: &Path) -> &'static str {
    let ext = path
        .extension()
        .and_then(|e| e.to_str())
        .map(|s| s.to_ascii_lowercase());
    match ext.as_deref() {
        Some("py") => "Python",
        Some("rs") => "Rust",
        Some("js" | "mjs" | "cjs") => "JavaScript",
        Some("ts" | "mts" | "cts") => "TypeScript",
        Some("html" | "htm") => "HTML",
        Some("css") => "CSS",
        Some("json") => "JSON",
        Some("toml") => "TOML",
        Some("yaml" | "yml") => "YAML",
        Some("md" | "markdown") => "Markdown",
        Some("c" | "h") => "C",
        Some("cpp" | "cc" | "cxx" | "hpp") => "C++",
        Some("java") => "Java",
        Some("go") => "Go",
        Some("php") => "PHP",
        Some("rb") => "Ruby",
        Some("sh" | "bash") => "Bash",
        Some("lua") => "Lua",
        Some("asm" | "s") => "ASM",
        _ => "Plain Text",
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn has_twenty_templates_with_github_star_note() {
        assert_eq!(TEMPLATES.len(), 20);
        for tpl in TEMPLATES {
            assert!(
                tpl.content.contains("Star PandaCE on GitHub"),
                "template {} missing required text",
                tpl.name
            );
        }
    }

    #[test]
    fn detects_language_from_extension() {
        assert_eq!(language_from_path(Path::new("main.rs")), "Rust");
        assert_eq!(language_from_path(Path::new("index.HTML")), "HTML");
        assert_eq!(language_from_path(Path::new("notes.txt")), "Plain Text");
    }
}
