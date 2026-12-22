# Instructions for agents

This repository is the **Cenit** design system.

- To **use** Cenit to design something, follow `skills/cenit/SKILL.md`.
- To **change** the system, the originals are `css/`, `js/`, `fonts/`, `tokens/`, `motifs/`, `icons/`, `docs/components.md` and `DESIGN.md`. `skills/cenit/` holds a copy so the skill works on its own: update both, then rebuild `downloads/cenit-skill.zip` from `skills/` with `zip -r -X ../downloads/cenit-skill.zip cenit`.
- Validate `DESIGN.md` with `npx @google/design.md lint DESIGN.md`.
- Check `examples/index.html` in Paper and Night after every change.
- Documentation, class names and props are in English. Keep it that way.
