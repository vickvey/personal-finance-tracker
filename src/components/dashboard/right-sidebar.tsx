export default function RightSidebar() {
  return (
    <aside
      aria-label="Right Sidebar"
      className="z-50 sticky top-0 h-screen border-l border-white/20 backdrop-blur-3xl w-96 hidden lg:block p-6 bg-gray-950"
    >
      {" "}
      <div className="flex flex-col gap-6">
        {" "}
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam,
          repudiandae praesentium accusantium natus molestias illum adipisci
          ullam quod qui exercitationem dolorum eius maiores laborum quo velit
          recusandae! Corporis, ipsam esse!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut fugit
          praesentium numquam eaque consequuntur exercitationem quibusdam
          molestias distinctio. Assumenda voluptates tempore a dolor! Maxime
          temporibus laborum voluptas quos quae. Molestias?
        </p>
      </div>
    </aside>
  );
}
