import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { backend_url } from "../utils";

function SearchAutocomplete({ searchText, setSearchText }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);  // 열림 상태 관리
  const containerRef = useRef(null);

  useEffect(() => {
    if (!searchText) {
      setSuggestions([]);
      setIsOpen(false); // 입력이 없으면 자동완성 닫기
      return;
    }

    setLoading(true);
    setIsOpen(true);  // 입력 있을 때 자동완성 열기
    const timeoutId = setTimeout(() => {
      fetch(`${backend_url}/api/v1/search/tags/suggest?prefix=${encodeURIComponent(searchText)}`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data);
          setLoading(false);
        })
        .catch(() => {
          setSuggestions([]);
          setLoading(false);
        });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchText]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);  // 외부 클릭 시 자동완성 닫기
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isVisible = isOpen && suggestions.length > 0;

  return (
    <>
      {isVisible && (
        <div
          ref={containerRef}
          style={{
            position: "absolute",
            backgroundColor: "white",
            border: "1px solid #ccc",
            width: "100%",
            top: "40px",
            maxHeight: "300px",
            zIndex: 10,
            fontSize: "16px",
            borderRadius:"8px"
          }}
        >
          {loading ? (
            <div
              style={{
                color: "#888",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "50px",
              }}
            >
              로딩 중...
            </div>
          ) : (
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {suggestions.length > 0 ? (
                suggestions.map((tag, idx) => (
                  <li
                    key={idx}
                    style={{
                      cursor: "pointer",
                      borderBottom: "1px solid #eee",
                      color: "gray",
                      fontSize: "16px",
                      padding: "4px 8px",
                      lineHeight: "1.4",
                    }}
                    onClick={() => setSearchText(tag)}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    <Link to={`/search/tag/${tag}`}> #{tag}</Link>
                  </li>
                ))
              ) : (
                <div
                  style={{
                    padding: "12px",
                    color: "gray",
                    textAlign: "center",
                    lineHeight: "1.4",
                  }}
                >
                  추천 결과가 없습니다.
                </div>
              )}
            </ul>
          )}
        </div>
      )}
    </>
  );
}

export default SearchAutocomplete;
