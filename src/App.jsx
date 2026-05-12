export default function ILPPalveluWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">ILP Palvelu</h1>
          </div>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#palvelut" className="hover:text-blue-700">Palvelut</a>
            <a href="#miksi" className="hover:text-blue-700">Miksi me</a>
            <a href="#toiminta" className="hover:text-blue-700">Toimintatapa</a>
            <a href="#yhteys" className="hover:text-blue-700">Yhteystiedot</a>
          </nav>

          <a
            href="tel:+358401234567"
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold transition"
          >
            Soita nyt
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white pt-36 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-widest text-green-300 font-semibold mb-4">
              Asennus • Huolto • Myynti
            </p>

            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Ilmalämpöpumput ammattitaidolla
            </h2>

            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Energiatehokkaat ratkaisut koteihin, mökeille ja yrityksille.
              Nopea ja luotettava palvelu Keski-Suomen alueella.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#yhteys"
                className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-2xl font-bold text-lg transition"
              >
                Pyydä tarjous
              </a>

              <a
                href="tel:+358401234567"
                className="border border-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-2xl font-bold text-lg transition"
              >
                Soita 040 123 4567
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop"
              alt="Ilmalämpöpumpun asennus"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section id="miksi" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-4">
              Miksi valita ILP Palvelu?
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tarjoamme laadukasta palvelua, energiatehokkaita ratkaisuja ja
              ammattitaitoista asennusta vuosien kokemuksella.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Ammattitaitoinen asennus',
                text: 'Asennukset turvallisesti ja valmistajan ohjeiden mukaisesti.',
              },
              {
                title: 'Nopea palvelu',
                text: 'Tarjoukset nopeasti ja joustavat asennusajat.',
              },
              {
                title: 'Energiatehokkuus',
                text: 'Säästä lämmityskuluissa ympäri vuoden.',
              },
              {
                title: 'Huolto & ylläpito',
                text: 'Pidempi käyttöikä ja parempi hyötysuhde.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow hover:shadow-xl transition"
              >
                <div className="text-4xl mb-4">✅</div>
                <h4 className="text-2xl font-bold mb-4 text-blue-900">
                  {item.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="palvelut" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-4">Palvelut</h3>
            <p className="text-lg text-gray-600">
              Kokonaisvaltaiset ilmalämpöpumppupalvelut saman katon alta.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                title: 'Ilmalämpöpumppujen asennus',
                text: 'Asennamme laadukkaat ilmalämpöpumput koteihin ja yrityksiin.',
                image:
                  'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Huolto ja puhdistus',
                text: 'Säännölliset huollot ja puhdistukset kaikille merkeille.',
                image:
                  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Myynti',
                text: 'Autamme valitsemaan juuri oikean laitteen kohteeseesi.',
                image:
                  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Vanhan pumpun vaihto',
                text: 'Päivitämme vanhan laitteen energiatehokkaaseen malliin.',
                image:
                  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg bg-gray-50"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-8">
                  <h4 className="text-2xl font-bold mb-4 text-blue-900">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {service.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="toiminta" className="py-24 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Näin palvelu toimii</h3>
            <p className="text-xl text-blue-100">
              Helppo ja vaivaton prosessi alusta loppuun.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              'Ota yhteyttä',
              'Kartoitus',
              'Asennus',
              'Käyttöönotto',
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur rounded-3xl p-8 text-center"
              >
                <div className="text-5xl font-extrabold text-green-400 mb-6">
                  {index + 1}
                </div>
                <h4 className="text-2xl font-bold">{step}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-4">
              Asiakkaiden kokemuksia
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Nopea asennus ja erittäin ystävällinen palvelu.',
              'Huolto onnistui nopeasti ja pumppu toimii täydellisesti.',
              'Selkeä tarjous ja siisti työnjälki.',
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow p-8"
              >
                <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  “{review}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-green-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-5xl font-extrabold mb-6">
            Pyydä tarjous jo tänään
          </h3>

          <p className="text-xl mb-10 text-green-100">
            Autamme löytämään energiatehokkaan ratkaisun kotiisi.
          </p>

          <a
            href="#yhteys"
            className="inline-block bg-white text-green-700 hover:bg-gray-100 px-10 py-5 rounded-2xl font-bold text-xl transition"
          >
            Lähetä tarjouspyyntö
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="yhteys" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-4xl font-bold text-blue-900 mb-6">
              Ota yhteyttä
            </h3>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Pyydä maksuton tarjous tai kysy lisää palveluistamme.
            </p>

            <div className="space-y-4 text-lg">
              <p><strong>Puhelin:</strong> 040 123 4567</p>
              <p><strong>Sähköposti:</strong> info@ilppalvelu.fi</p>
              <p><strong>Toimialue:</strong> Keski-Suomi</p>
            </div>
          </div>

          <form className="bg-gray-50 p-8 rounded-3xl shadow-lg space-y-6">
            <input
              type="text"
              placeholder="Nimi"
              className="w-full border border-gray-300 rounded-xl px-5 py-4"
            />

            <input
              type="email"
              placeholder="Sähköposti"
              className="w-full border border-gray-300 rounded-xl px-5 py-4"
            />

            <input
              type="tel"
              placeholder="Puhelin"
              className="w-full border border-gray-300 rounded-xl px-5 py-4"
            />

            <textarea
              placeholder="Viesti"
              rows="5"
              className="w-full border border-gray-300 rounded-xl px-5 py-4"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl font-bold text-lg transition"
            >
              Lähetä tarjouspyyntö
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h4 className="text-2xl font-bold text-white mb-3">ILP Palvelu</h4>
            <p>Ilmalämpöpumppujen asennus ja huolto</p>
          </div>

          <div>
            <p>info@ilppalvelu.fi</p>
            <p>040 123 4567</p>
          </div>

          <div>
            <p>© 2026 ILP Palvelu</p>
            <p>Kaikki oikeudet pidätetään.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
