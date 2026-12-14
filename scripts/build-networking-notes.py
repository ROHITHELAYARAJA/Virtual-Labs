"""Optional: regenerate the checked-in PDF (requires ReportLab)."""
from html import escape
import json
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

frontend = Path(__file__).resolve().parents[1] / "frontend"
data = json.loads((frontend / "content/computer-networks-notes.json").read_text())
styles = getSampleStyleSheet()
styles["Heading1"].textColor = colors.HexColor("#17233a")
styles["Heading2"].textColor = colors.HexColor("#17233a")
story = [Paragraph("V.S.B. Engineering College | Department of AI &amp; Data Science", styles["Normal"]),
         Spacer(1, 16), Paragraph(escape(data["title"]), styles["Heading1"]),
         Paragraph(escape(data["summary"]), styles["BodyText"])]
for section in data["sections"]:
    story += [Paragraph(escape(section["title"]), styles["Heading2"]),
              Paragraph(escape(section["text"]), styles["BodyText"])]
story += [Paragraph("Further reading", styles["Heading2"])]
for source in data["sources"]:
    story.append(Paragraph(f'<link href="{escape(source["url"], quote=True)}" color="#224c83">{escape(source["title"])}</link>', styles["BodyText"]))
dest = frontend / "public/materials/computer-networks-notes.pdf"
dest.parent.mkdir(parents=True, exist_ok=True)
SimpleDocTemplate(str(dest), title=data["title"], author="VSB Virtual Labs project", invariant=1).build(story)

quick_notes = json.loads((frontend / "content/lab-quick-notes.json").read_text())
for lab_id, notes in quick_notes.items():
    title = f"{notes['title']}: Quick Lab Notes"
    story = [Paragraph("V.S.B. Engineering College | Department of AI &amp; Data Science", styles["Normal"]),
             Spacer(1, 16), Paragraph(escape(title), styles["Heading1"])]
    for heading, field in [("Core idea", "concept"), ("Try it in the lab", "practice")]:
        story.extend([Paragraph(heading, styles["Heading2"]),
                      Paragraph(escape(notes[field]), styles["BodyText"])])
    url = escape(notes["url"], quote=True)
    name = escape(notes["source"])
    story.extend([Paragraph("Further reading", styles["Heading2"]),
                  Paragraph(f'<link href="{url}" color="#224c83">{name}</link>', styles["BodyText"])])
    out = dest.parent / f"{lab_id}-quick-notes.pdf"
    SimpleDocTemplate(str(out), title=title, author="VSB Virtual Labs project", invariant=1).build(story)
