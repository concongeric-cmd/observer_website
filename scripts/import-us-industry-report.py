"""Import the supplied report with: python scripts/import-us-industry-report.py <report.html>."""

import base64
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/data/us-industry"
IMAGES = ROOT / "public/images/us-industry"

# Periods and units are transcribed from the figure keys and captions.
FIGURES = {
    "01": ("2020–2024", "USD billions, current prices"),
    "02": ("May–September 2026", "Thousands of jobs, seasonally adjusted"),
    "03": ("2019 and 2024", "Millions of provider-reported enrollments"),
    "04": ("2019 and 2024", "Estimated number of centers"),
    "05": ("2024", "Percent of centers"),
    "06": ("2019 and 2024", "Percent of centers"),
    "07": ("2019 and 2024", "Millions of providers"),
    "08": ("2019 and 2024", "Millions of provider-reported enrollments"),
    "09": ("2019 and 2024", "Percent of providers"),
    "10": ("2019 and 2024", "Tens of thousands of staff"),
    "11": ("2019 and 2024", "Average hourly wages in nominal USD"),
    "12": ("2019 and 2024", "Median hourly wages in nominal USD"),
    "13": ("2019 and 2024", "Percent of lead teachers and teachers"),
    "14": ("Year ended December 31, 2025", "USD billions"),
    "15": ("Year ended December 31, 2025", "USD millions"),
    "16": ("Year ended December 31, 2025", "Percent of segment revenue"),
    "17": ("2024–2025 school year", "Percent of four-year-olds"),
    "18": ("2024–2025 school year", "Percent of three-year-olds"),
    "19": ("2024–2025 school year", "USD per enrolled child"),
    "20": ("2025", "Annual USD per infant"),
    "21": ("2025", "Annual USD per infant"),
    "22": ("2024–2025 school year", "Percent of four-year-olds and USD per child"),
    "23": ("2024–2025 school year and 2025 prices", "Percent of four-year-olds and annual USD per infant"),
    "24": ("2024–2025 school year", "Percent of four-year-olds and policy benchmarks out of ten"),
    "25": ("2025", "Annual USD per infant in each setting"),
    "26": ("2025", "Annual price difference in USD"),
    "27": ("2024–2025 school year", "USD billions in state funding"),
    "28": ("2023–2024 to 2024–2025 school years", "Change in enrolled four-year-olds"),
    "29": ("2024–2025 school year", "USD per enrolled child by funding source"),
    "30": ("FY2024", "Funded slots"),
}

STATE_NAMES_ZH = """
阿拉巴马州|阿拉斯加州|亚利桑那州|阿肯色州|加利福尼亚州|科罗拉多州|康涅狄格州|特拉华州|哥伦比亚特区|佛罗里达州|佐治亚州|夏威夷州|爱达荷州|伊利诺伊州|印第安纳州|爱荷华州|堪萨斯州|肯塔基州|路易斯安那州|缅因州|马里兰州|马萨诸塞州|密歇根州|明尼苏达州|密西西比州|密苏里州|蒙大拿州|内布拉斯加州|内华达州|新罕布什尔州|新泽西州|新墨西哥州|纽约州|北卡罗来纳州|北达科他州|俄亥俄州|俄克拉荷马州|俄勒冈州|宾夕法尼亚州|罗得岛州|南卡罗来纳州|南达科他州|田纳西州|得克萨斯州|犹他州|佛蒙特州|弗吉尼亚州|华盛顿州|西弗吉尼亚州|威斯康星州|怀俄明州
""".strip().split("|")

STATE_METRICS = [
    "coverage4", "coverage3", "enrolled34", "statePerChild", "stateTotal", "allPerChild",
    "centerInfant", "centerToddler", "centerAge4", "familyInfant", "familyAge4",
]

STATE_HEADINGS = {
    "1": "State context",
    "2": "Public Pre-K coverage and resources",
    "3": "Center-based and family child care prices",
    "4": "Policy benchmarks and long-term changes",
    "5": "Federal programs and further observations",
}

# Primary website homes for volume chapters. The full library retains their original order.
TAB_BY_CHAPTER = {
    1: "types sector sector sector operations types operations companies technology operations sector sector operations operations curriculum curriculum curriculum technology curriculum sector sector sector overview".split(),
    2: "overview sector types operations operations types operations companies companies companies operations sector".split(),
    3: "sector operations operations operations operations operations operations operations operations operations operations technology sector operations operations".split(),
    4: ["curriculum"] * 16,
    5: ["types"] * 12 + ["operations", "operations"],
    6: ["sector"] * 15,
    7: ["regions"] * 51,
}

# Official destinations for source links that returned 404 during the import review.
SOURCE_URL_UPDATES = {
    "https://uscode.house.gov/view.xhtml?req=%28title%3A26+section%3A129+edition%3Aprelim%29":
        "https://uscode.house.gov/us/usc/119-118/t26/s129/",
    "https://www.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise":
        "https://search.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise",
    "https://www.decal.ga.gov/Prek/History.aspx":
        "https://www.decal.ga.gov/PreK/History.aspx",
    "https://families.decal.ga.gov/program-resources/prek":
        "https://www.decal.ga.gov/bfts/enrollinginprek.aspx",
    "https://www.ftc.gov/news-events/topics/protecting-consumer-privacy-security/kids-privacy-coppa":
        "https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy",
}


def clean(node):
    return node.get_text(" ", strip=True)


def citation_text(node):
    links = node.select("a")
    assert all(a["href"].startswith("#source-") for a in links)
    sources = list(dict.fromkeys(a["href"].removeprefix("#source-") for a in links))
    for link in links:
        link.decompose()
    return re.sub(r"\s+([.,;:])", r"\1", clean(node)), sources


def write_json(filename, data):
    (DATA / filename).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def figure(node):
    ident = node["id"]
    image = node.img
    assert re.fullmatch(r"chart-[a-z0-9_]+", ident)
    header = node.select_one(".chart-reading-key, .english-figure")
    title = clean(header.h3).replace("District Of Columbia", "District of Columbia")
    state = ident.startswith("chart-state_")
    period, units = ("2024–2025 school year and 2025 prices", "Percent coverage and annual USD") if state else FIGURES[ident[6:8]]
    reading = clean(header.p) if not state else ""
    caption = node.figcaption
    caption.b.decompose()
    # Save the caption's final line as the qualification. Source names are linked below.
    _caption_with_source_names, sources = citation_text(caption)
    note = str(caption).split("<br/>")[-1]
    note = clean(BeautifulSoup(note, "html.parser"))
    prefix, data = image["src"].split(",", 1)
    assert prefix == "data:image/png;base64"
    filename = ident + ".png"
    (IMAGES / filename).write_bytes(base64.b64decode(data, validate=True))
    return {
        "type": "figure", "id": ident, "title": title, "reading": reading,
        "note": note, "sources": sources, "file": filename, "period": period, "units": units,
        "width": int(image["width"]), "height": int(image["height"]),
    }


def table(node, label):
    columns = [clean(th) for th in node.select("thead th")]
    rows = [[citation_text(td) for td in tr.select("td")] for tr in node.select("tbody tr")]
    assert all(len(row) == len(columns) for row in rows)
    return {"type": "table", "title": label, "columns": columns, "rows": rows}


def state_metrics(blocks):
    tables = [block for block in blocks if block["type"] == "table"]
    assert [len(t["rows"]) for t in tables] == [6, 5]
    results = {}
    for key, row in zip(STATE_METRICS, [row for t in tables for row in t["rows"]], strict=True):
        value = row[1][0]
        numeric = re.fullmatch(r"(?:USD|US)?\s*\$?\s*([\d,]+(?:\.\d+)?)(?:%| people)?", value)
        assert numeric or value in ("Not reported", "Not applicable"), value
        results[key] = float(numeric[1].replace(",", "")) if numeric else None
    return results


def run(path):
    report = BeautifulSoup(path.read_bytes(), "html.parser")
    DATA.mkdir(parents=True, exist_ok=True)
    IMAGES.mkdir(parents=True, exist_ok=True)
    sources = {}
    for node in report.select("#sources > div[id]"):
        ident = node["id"].removeprefix("source-")
        original_urls = list(dict.fromkeys(a["href"] for a in node.select("a[href]")))
        urls = list(dict.fromkeys(SOURCE_URL_UPDATES.get(url, url) for url in original_urls))
        assert all(urlsplit(url).scheme in ("http", "https") for url in urls)
        sources[ident] = {"title": re.sub(r"^\[\d+\]\s*", "", clean(node.b)), "note": clean(node.p), "urls": urls}
        if urls != original_urls:
            sources[ident]["originalUrls"] = original_urls
    topics, states, volumes = [], [], []
    for index, volume in enumerate(report.select("main > section[id^=volume-]"), 1):
        sections, intro = [], []
        chapter = None
        for node in volume.find_all(recursive=False):
            if node.name == "h2":
                number = len(sections) + 1
                assert node["id"] == f"volume-{index}-s{number}"
                title = re.sub(r"^Chapter \d+:?\s+", "", clean(node)).replace("District Of Columbia", "District of Columbia")
                chapter = {"id": node["id"], "title": title, "blocks": []}
                sections.append(chapter)
                label = title
            elif node.name == "p" and not node.get("class"):
                text, refs = citation_text(node)
                if index == 7:
                    text = text.replace("Among the age four enrolled projects, age three accounts", "Among enrolled three- and four-year-olds, three-year-olds account")
                block = {"type": "paragraph", "text": text, "sources": refs}
                (chapter["blocks"] if chapter else intro).append(block)
            elif chapter and node.name == "h3":
                text = clean(node)
                label = STATE_HEADINGS[text.split()[0]] if index == 7 else text
                chapter["blocks"].append({"type": "heading", "text": label})
            elif chapter and node.name == "figure":
                chapter["blocks"].append(figure(node))
            elif chapter and node.name == "div" and node.table:
                chapter["blocks"].append(table(node.table, label))
            else:
                assert not chapter, node.name
        assert len(sections) == len(TAB_BY_CHAPTER[index])
        volumes.append({"number": index, "intro": intro, "title": clean(volume.h1).split(" · ", 1)[-1]})
        for number, chapter in enumerate(sections, 1):
            topic = {"id": chapter["id"], "number": number, "volume": index, "title": chapter["title"], "section": TAB_BY_CHAPTER[index][number - 1]}
            if index == 7:
                chart = next(block for block in chapter["blocks"] if block["type"] == "figure")
                ident = chart["id"].removeprefix("chart-state_").replace("_", "-")
                states.append({"id": ident, "topicId": chapter["id"], "name": [STATE_NAMES_ZH[number - 1], chapter["title"]], "metrics": state_metrics(chapter["blocks"])})
                topic["stateId"] = ident
            topics.append(topic)
        write_json(f"volume-{index}.json", {chapter["id"]: chapter["blocks"] for chapter in sections})
    extras = [figure(node) for node in report.select("#additional-charts figure")]
    assert len(topics) == 146 and len(states) == 51 and len(sources) == 98
    write_json("index.json", {"cutoff": "2026-10-15", "topics": topics, "states": states, "volumes": volumes})
    write_json("sources.json", sources)
    write_json("supplement.json", extras)


if __name__ == "__main__":
    run(Path(sys.argv[1]))
