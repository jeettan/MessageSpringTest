type Props = {
  title: string;
  image: string;
  flip?: boolean;
};

export default function SportCard({ title, image, flip = false }: Props) {
  return (
    <div
      className={`flex w-full items-stretch ${
        flip ? "flex-col-reverse" : "flex-col"
      } gap-3 sm:gap-4`}
    >
      <h3 className="w-full rounded-md bg-gray-100 px-4 py-3 text-center text-base font-bold sm:text-lg lg:text-[22px]">
        {title}
      </h3>
      <div className="w-full overflow-hidden rounded-md">
        <img
          src={image}
          alt={title}
          className="aspect-square w-full object-cover"
        />
      </div>
    </div>
  );
}
