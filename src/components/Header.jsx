const Header = () => {
  return (
    <div className="flex justify-center mt-6">
      <div
        className="relative rounded-lg overflow-hidden"
        style={{
          width: "1250px", // match your design width
          height: "510px", // match your image height
          backgroundImage: "url(header_img.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute top-0 left-0 pt-38 pl-28 text-white w-1/2">
          <h1
            style={{
              opacity: 0,
              animation: "fadeInSlide 0.8s ease forwards",
              animationDelay: "0ms",
            }}
            className="text-5xl font-medium mb-4"
          >
            Order your <br />
            <span
              style={{
                // you can animate span separately or rely on the h1 animation
                opacity: 0,
                animation: "fadeInSlide 0.8s ease forwards",
                animationDelay: "0ms",
              }}
              className="leading-[1.5]"
            >
              favourite food here
            </span>
          </h1>

          <p
            style={{
              opacity: 0,
              animation: "fadeInSlide 0.8s ease forwards",
              animationDelay: "300ms",
            }}
            className="mb-6 text-lg"
          >
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise.
          </p>

          <button
            style={{
              opacity: 0,
              animation: "fadeInSlide 0.8s ease forwards",
              animationDelay: "600ms",
            }}
            className="bg-white text-black px-8 py-3 rounded-full font-medium"
          >
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
