import React from "react";
import { skillsData } from "../data/portfolioData";
import { Layout, Database, Wrench, Sparkles } from "lucide-react";
import {
  Html5Symbol,
  Css3Symbol,
  JavascriptSymbol,
  ReactSymbol,
  ResponsiveSymbol,
  SqlSymbol,
  DbDesignSymbol,
  NormalizationSymbol,
  CsharpSymbol,
  AspnetSymbol,
  GitSymbol,
  VscodeSymbol,
  SsmsSymbol
} from "./Icons";

function Skills() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case "Layout":
        return <Layout size={22} />;
      case "Database":
        return <Database size={22} />;
      case "Wrench":
        return <Wrench size={22} />;
      default:
        return <Sparkles size={22} />;
    }
  };

  const getSkillSymbol = (symbolKey, color) => {
    switch (symbolKey) {
      case "html5":
        return <Html5Symbol size={26} color={color} />;
      case "css3":
        return <Css3Symbol size={26} color={color} />;
      case "javascript":
        return <JavascriptSymbol size={26} color={color} />;
      case "responsive":
        return <ResponsiveSymbol size={26} color={color} />;
      case "react":
        return <ReactSymbol size={26} color={color} />;
      case "sql":
        return <SqlSymbol size={26} color={color} />;
      case "dbdesign":
        return <DbDesignSymbol size={26} color={color} />;
      case "normalization":
        return <NormalizationSymbol size={26} color={color} />;
      case "csharp":
        return <CsharpSymbol size={26} color={color} />;
      case "aspnet":
        return <AspnetSymbol size={26} color={color} />;
      case "git":
        return <GitSymbol size={26} color={color} />;
      case "vscode":
        return <VscodeSymbol size={26} color={color} />;
      case "ssms":
        return <SsmsSymbol size={26} color={color} />;
      default:
        return <Sparkles size={24} style={{ color }} />;
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="section-container hidden-on-scroll">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-pill">Skills & Competencies</span>
          <h2 className="section-title">
            My <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive set of tools, frameworks, databases, and methodologies I utilize to engineer reliable web applications.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="skills-grid">
          {skillsData.map((category, idx) => (
            <div key={idx} className="skill-category-card">
              {/* Category Header */}
              <div className="category-header">
                <div className="category-icon-box">
                  {getCategoryIcon(category.icon)}
                </div>
                <div>
                  <h3 className="category-title">{category.category}</h3>
                  <span className="category-count">{category.skills.length} Technologies</span>
                </div>
              </div>

              {/* Skills Symbol Cards */}
              <div className="skill-symbols-grid">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-symbol-card">
                    <div
                      className="symbol-icon-wrapper"
                      style={{
                        backgroundColor: `${skill.color}14`,
                        borderColor: `${skill.color}30`
                      }}
                    >
                      {getSkillSymbol(skill.symbol, skill.color)}
                    </div>
                    <div className="symbol-info">
                      <span className="symbol-name">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}

export default Skills;
