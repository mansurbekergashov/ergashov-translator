import { useEffect, useState } from "react";
import Header from "./components/Header";
import play from "/src/assets/play.svg";
import link from "/src/assets/link.svg";
import cantFind from "/src/assets/cantFind.png";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton"

export default function Home({font}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [findError, setFindError] = useState(null);
  const [word, setWord] = useState("");

  function handleAudio() {
    const audio = data.phonetics[0].audio
      ? data.phonetics[0].audio
      : data.phonetics[1].audio;

    if (audio) {
      new Audio(audio).play();
    } else {
      toast.error("Audio mavjud emas");
    }
  }

  function handleSearch(e) {
    e.preventDefault();

    if (!word.trim()) {
      setError("Whoops, can't be empty...");
      setData(null);
      return;
    }
    setData(null)

    setLoading(true);
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        if (res.title) {
          setFindError(res);
          setData(null);
          return;
        }
        console.log(res);
        setData(res[0]);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <div style={{ fontFamily: font }}>

      {/* SEARCH */}
      <div className="flex justify-center">
        <form onSubmit={handleSearch}>
          <input
            value={word}
            type="text"
            className="bg-[#F4F4F4] rounded-md py-2 px-4 mt-13 lg:w-220 md:w-150 sm:w-120 max-sm:w-70 dark:bg-[#1F1F1F]"
            placeholder="Search for any word..."
            onChange={(e) => {
              setWord(e.target.value);
              setError("");
              setFindError("")
              setData(null);
            }}
          />
        </form>
      </div>


      {error && <p className="text-[#FF5252] container mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">{error}</p>}
      
      {findError && ( 
        <div className="container flex flex-col items-center mt-30 mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">
          <img src={cantFind} alt="can't find" />
          <h2 className="mt-10 font-bold text-[20px]">{findError.title}</h2>
          <p className="text-center mt-6 text-[#757575]">{findError.resolution} {findError.message}</p>
        </div>)}

      {loading && ( 
        <div className="container mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">
          <div className="flex justify-between mt-11 container mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">
          <div>
            <Skeleton className="container mx-auto w-40 h-8" />
            <Skeleton className="w-12 h-4 mt-4" />
          </div>
          <Skeleton className="w-18 h-18 rounded-full" />
        </div>
        <div>
          <Skeleton className="container mt-10 h-8 max-w-40" />
          <div className="mt-10">
            <div>
              <Skeleton className="container mt-10 h-6 max-w-30 " />
            </div>
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
              <Skeleton className="container ml-10 mt-6 h-4 max-w-full" />
          </div>
        </div>
      </div>
        
      )}


      {/* INFO */}
      {data && (
        <section className="container mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">
          <div className="flex justify-between items-center mt-11">
            <span>
              {data.word && (
                <h1 className="font-bold lg:text-5xl max-lg:text-4xl max-md:text-3xl">
                  {data.word}
                </h1>
              )}
              {data.phonetic && (
                <p className="mt-3 text-[#A445ED]">{data.phonetic}</p>
              )}
            </span>
            <button
              onClick={() => {
                handleAudio();
              }}
            >
              <img src={play} className="hover:opacity-70" alt="Play img" />
            </button>
          </div>

          <div className="mt-10">
            {data && (
              <p className="font-bold italic text-2xl">
                {data.meanings[0]?.partOfSpeech}
              </p>
            )}
            <h3 className="mt-10 text-[20px] text-[#757575]">Meaning</h3>
            <ul className="flex flex-col marker:text-[#8F19E8]">
              {data.meanings[0]?.definitions ? (
                data.meanings[0]?.definitions.map((def) => {
                  return (
                    <li key={def.definition} className="my-3 list-disc ml-10 text-[18px] text-[#2D2D2D] dark:text-white">
                      {def.definition}
                    </li>
                  );
                })
              ) : (
                <p className="text-[18px] ml-10 my-3 text-[#e62323]">
                  No meanings
                </p>
              )}
            </ul>

            <div className="flex mt-16 items-start">
              <p className="text-[20px] text-[#757575]">Synonymous</p> &nbsp;
              &nbsp;
              <p className="text-[#A445ED] text-[20px] font-bold">
                {data.meanings[0]?.synonyms &&
                  data.meanings[0]?.synonyms.map((synonym) => {
                    return <>{synonym}, </>;
                  })}
              </p>
            </div>
          </div>

          <div className="mt-10">
            {data && (
              <p className="font-bold italic text-2xl">
                {data.meanings[1]?.partOfSpeech}{" "}
              </p>
            )}
            <h3 className="mt-10 text-[#757575] text-[20px]">Meaning</h3>
            <ul className="flex flex-col marker:text-[#8F19E8]">
              {data.meanings[1]?.definitions ? (
                data.meanings[1]?.definitions.map((def) => {
                  return (
                    <li key={def.definition} className="my-3 list-disc ml-10 text-[18px] text-[#2D2D2D] dark:text-white">
                      {def.definition}
                    </li>
                  );
                })
              ) : (
                <p className="text-[18px] ml-10 my-3 text-[#e62323]">
                  No meanings
                </p>
              )}
            </ul>
          </div>

          <hr className="text-gray-200 mt-10" />

          <footer className="mt-10 flex gap-3 mb-8 container mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70 max-sm:flex-col">
            <p className="text-[#757575]">Source </p>
            <div className="flex gap-2 items-center">
              <a href={data.sourceUrls} target="_blank" className="text-[#2D2D2D] footer-link dark:text-white">{data.sourceUrls} </a>
              <img width="12px" src={link} alt="Link" />
            </div>
          </footer>
        </section>
      )}
    </div>
  );
}
