import { ChangeEvent, DragEvent, FormEvent, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Facebook,
  FileImage,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Trash2,
  Upload,
} from 'lucide-react';
import { CONTACT_INFO, QUOTE_CATEGORIES, QuoteCategory } from '../data/beoplastData';

interface QuoteFormSectionProps {
  selectedCategories: QuoteCategory[];
  onToggleCategory: (category: QuoteCategory) => void;
  onResetCategories: () => void;
}

interface SubmittedQuote {
  name: string;
  phone: string;
  location: string;
  details: string;
  categories: QuoteCategory[];
  fileName?: string;
}

export function QuoteFormSection({
  selectedCategories,
  onToggleCategory,
  onResetCategories,
}: QuoteFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedQuote | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const attachFile = (file: File | null) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setUploadedFile(file);
    if (file && file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    attachFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    if (file) attachFile(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-()/]/g, '');
    if (cleanedPhone.length < 7) {
      setPhoneError('Molimo unesite ispravan broj telefona kako bismo mogli da vas kontaktiramo.');
      return;
    }

    setPhoneError('');
    setSubmitted({
      name: name.trim() || 'Poštovani klijentu',
      phone: phone.trim(),
      location: location.trim() || 'Valjevo i okolina',
      details: details.trim(),
      categories: selectedCategories,
      fileName: uploadedFile?.name,
    });
  };

  // Static hosting has no backend, so the upit is handed off to Viber/WhatsApp or email.
  const quoteMessage = submitted
    ? [
        'Upit za ponudu sa sajta',
        `Ime: ${submitted.name}`,
        `Telefon: ${submitted.phone}`,
        `Lokacija: ${submitted.location}`,
        submitted.categories.length > 0 ? `Sistemi: ${submitted.categories.join(', ')}` : '',
        submitted.details ? `Opis: ${submitted.details}` : '',
        submitted.fileName ? `Prilog (poslati u poruci): ${submitted.fileName}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleNewRequest = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setLocation('');
    setDetails('');
    attachFile(null);
    onResetCategories();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="ponuda" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Context & Local Coverage */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB]">
              Besplatna ponuda
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D1117] leading-tight">
              Zatražite besplatnu ponudu ili zakažite merenje
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Izaberite šta vam je potrebno i ostavite kontakt — javljamo se u najkraćem roku sa
              okvirnom ponudom i terminom za besplatno merenje na vašoj adresi.
            </p>

            {/* Direct Contact Blocks */}
            <div className="mt-9 border-t border-slate-200 divide-y divide-slate-200">
              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Telefon / Viber / WhatsApp</p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1 inline-block text-lg font-bold text-[#0D1117] hover:text-[#2563EB] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 inline-block text-sm font-semibold text-[#0D1117] hover:text-[#2563EB] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Adresa i područje rada</p>
                  <p className="mt-1 text-sm font-semibold text-[#0D1117]">
                    {CONTACT_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Izlazak na teren: Valjevo, Petnica, Divčibare, Mionica, Ub, Lajkovac, Osečina
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Radno vreme</p>
                  <p className="mt-1 text-sm font-semibold text-[#0D1117] tabular-nums">
                    {CONTACT_INFO.workingHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Social Profiles */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0D1117] bg-[#F4F6F9] hover:bg-slate-200/80 border border-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Facebook stranica</span>
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0D1117] bg-[#F4F6F9] hover:bg-slate-200/80 border border-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Instagram {CONTACT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Quote Form Card */}
          <div className="lg:col-span-7 bg-[#F4F6F9] border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-6">
                <div className="w-12 h-12 rounded-md bg-[#2563EB] text-white inline-flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#0D1117] tracking-tight">
                  Upit je spreman za slanje
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Hvala, <span className="font-semibold text-[#0D1117]">{submitted.name}</span>.
                  Proverite podatke i pošaljite upit jednim klikom — javljamo se na broj{' '}
                  <span className="font-semibold text-[#0D1117] tabular-nums">
                    {submitted.phone}
                  </span>{' '}
                  u najkraćem roku radi preciziranja detalja i termina merenja.
                </p>

                <div className="mt-6 p-4 bg-white border border-slate-200 rounded-md space-y-2 text-sm">
                  {submitted.categories.length > 0 && (
                    <p className="text-slate-600">
                      <span className="font-medium text-[#0D1117]">Izabrani sistemi:</span>{' '}
                      {submitted.categories.join(', ')}
                    </p>
                  )}
                  <p className="text-slate-600">
                    <span className="font-medium text-[#0D1117]">Lokacija:</span>{' '}
                    {submitted.location}
                  </p>
                  {submitted.details && (
                    <p className="text-slate-600">
                      <span className="font-medium text-[#0D1117]">Opis:</span> {submitted.details}
                    </p>
                  )}
                  {submitted.fileName && (
                    <p className="text-slate-600">
                      <span className="font-medium text-[#0D1117]">Prilog:</span>{' '}
                      {submitted.fileName}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.phoneDigits}?text=${encodeURIComponent(quoteMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Pošalji preko WhatsApp-a
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      'Upit za ponudu sa sajta'
                    )}&body=${encodeURIComponent(quoteMessage)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0D1117] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Pošalji imejlom
                  </a>
                </div>

                {submitted.fileName && (
                  <p className="mt-3 text-xs text-slate-500">
                    Fotografiju priložite direktno u poruci koja se otvori.
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleNewRequest}
                  className="mt-5 text-sm font-semibold text-slate-600 hover:text-[#0D1117] underline underline-offset-4 cursor-pointer"
                >
                  Izmeni ili pošalji novi upit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Multi-select Product Chips */}
                <div>
                  <label className="block text-sm font-semibold text-[#0D1117] mb-3">
                    Šta vam je potrebno?{' '}
                    <span className="font-normal text-slate-500">(možete izabrati više opcija)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {QUOTE_CATEGORIES.map((category) => {
                      const isSelected = selectedCategories.includes(category);
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onToggleCategory(category)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                            isSelected
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0D1117]'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                          <span>{category}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#0D1117] mb-1.5"
                    >
                      Ime i prezime
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="npr. Marko Petrović"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0D1117] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#0D1117] mb-1.5"
                    >
                      Broj telefona <span className="text-[#2563EB]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError('');
                      }}
                      placeholder="npr. 064 123 4567"
                      aria-invalid={Boolean(phoneError)}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#0D1117] bg-white border rounded-md placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        phoneError
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                      }`}
                    />
                    {phoneError && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {phoneError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-sm font-medium text-[#0D1117] mb-1.5"
                  >
                    Lokacija
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="npr. Valjevo, Petnica, Divčibare, okolina..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0D1117] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                {/* Dimensions / Description */}
                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-sm font-medium text-[#0D1117] mb-1.5"
                  >
                    Okvirne dimenzije ili opis
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="npr. 3 dvokrilna prozora 140x140 cm, antracit boja, sa aluminijumskim roletnama..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0D1117] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
                  />
                </div>

                {/* File Upload Dropzone */}
                <div>
                  <span className="block text-sm font-medium text-[#0D1117] mb-1.5">
                    Dodajte sliku otvora ili skice (opciono)
                  </span>

                  {!uploadedFile ? (
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className={`border border-dashed rounded-md px-4 py-5 text-center transition-colors cursor-pointer ${
                        isDragging
                          ? 'border-[#2563EB] bg-[#2563EB]/5'
                          : 'border-slate-300 bg-white hover:border-slate-400'
                      }`}
                    >
                      <Upload
                        className="w-5 h-5 mx-auto text-slate-400"
                        aria-hidden="true"
                      />
                      <p className="mt-2 text-sm text-slate-700 font-medium">
                        Kliknite da izaberete fajl ili prevucite ovde
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        JPG, PNG ili PDF (fotografija prozora, vrata ili ručna skica mera)
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3 p-3 bg-white border border-slate-200 rounded-md">
                      <div className="flex items-center gap-3 min-w-0">
                        {previewUrl ? (
                          <img
                            src={previewUrl}
                            alt="Pregled priložene slike"
                            className="w-11 h-11 rounded object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded bg-slate-100 inline-flex items-center justify-center text-slate-500 shrink-0">
                            <FileImage className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0D1117] truncate">
                            {uploadedFile.name}
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {(uploadedFile.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          attachFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        aria-label="Ukloni priloženi fajl"
                        className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Pošalji zahtev za ponudu
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
