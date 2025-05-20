import { useState, useEffect } from 'react';
import './AccordionContent.css';

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <div className="accordion-header" onClick={onClick}>
        <h3>{title}</h3>
        <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && (
        <div className="accordion-content">
          {content}
        </div>
      )}
    </div>
  );
};

const AccordionContent = ({ pageId }) => {
  const [sections, setSections] = useState([]);
  const [openSection, setOpenSection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPageContent = async () => {
      // In a real app, this would fetch from an API based on pageId
      const mockSections = [
        { 
          id: 'section-1', 
          title: 'Introduction', 
          content: 'Learn the basics of our platform...' 
        },
        { 
          id: 'section-2', 
          title: 'Key Features', 
          content: 'Explore the main features...' 
        },
        { 
          id: 'section-3', 
          title: 'Best Practices', 
          content: 'Follow these guidelines...' 
        }
      ];
      
      setSections(mockSections);
      setLoading(false);
      setOpenSection(null);
    };

    if (pageId) {
      setLoading(true);
      fetchPageContent();
    }
  }, [pageId]);

  if (!pageId) {
    return <div className="accordion-container">Please select a page</div>;
  }

  if (loading) {
    return <div className="accordion-container">Loading...</div>;
  }

  return (
    <div className="accordion-container">
      {sections.map(section => (
        <AccordionItem
          key={section.id}
          title={section.title}
          content={section.content}
          isOpen={openSection === section.id}
          onClick={() => setOpenSection(
            openSection === section.id ? null : section.id
          )}
        />
      ))}
    </div>
  );
};

export default AccordionContent;