import { MapPin, House, CircleDollarSign } from "lucide-react";

const fields = [
  { label: "Location", Icon: MapPin },
  { label: "Type", Icon: House },
  { label: "Price Range", Icon: CircleDollarSign },
];

function SearchBox() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="relative z-10 mx-auto -mt-12 mb-16 flex w-[90%] max-w-[1070px] flex-col gap-6 rounded-[18px] bg-[#DDC7BB] p-[30px] shadow-lg xl:h-[160px] xl:flex-row xl:items-center"
    >
      {fields.map(({ label, Icon }) => (
        <label
          key={label}
          className="flex h-[58px] shrink-0 items-center gap-2 rounded-md bg-[#FFF7F2] px-4 xl:w-[252px]"
        >
          <input
            type="text"
            placeholder={label}
            aria-label={label}
            className="min-w-0 flex-1 bg-transparent font-semibold text-[#2C1B13] outline-none placeholder:text-[#5A4A42]"
          />
          <Icon className="h-5 w-5 shrink-0 text-[#2C1B13]" />
        </label>
      ))}

      <button
        type="submit"
        className="h-[58px] shrink-0 cursor-pointer rounded-md bg-[#2C1B13] font-semibold text-white transition hover:bg-[#4A3126] xl:ml-auto xl:w-[156px]"
      >
        Sign up
      </button>
    </form>
  );
}

export default SearchBox;