import React, { useState } from 'react';
import { CheckCircle2, MapPin, Plus, X } from 'lucide-react';
import type { SavedAddress } from '../types/models';
import { addressShortSummary } from '../utils/format';

export function AddEditAddressModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: SavedAddress | null;
  onSave: (address: SavedAddress) => void;
  onClose: () => void;
}) {
  const [label, setLabel] = useState(initial?.label ?? 'Home');
  const [recipientName, setRecipientName] = useState(initial?.recipientName ?? 'Ankit');
  const [phone, setPhone] = useState(initial?.phone ?? '9876543210');
  const [houseFlat, setHouseFlat] = useState(initial?.houseFlat ?? '');
  const [streetArea, setStreetArea] = useState(initial?.streetArea ?? '');
  const [landmark, setLandmark] = useState(initial?.landmark ?? '');
  const [city, setCity] = useState(initial?.city ?? 'Bengaluru');
  const [pincode, setPincode] = useState(initial?.pincode ?? '');
  const [isDefault, setIsDefault] = useState(initial?.isDefault ?? true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!houseFlat.trim() || !streetArea.trim() || !city.trim() || pincode.replace(/\D/g, '').length !== 6) {
      setError('Please enter House/Flat, Street/Area, City, and a valid 6-digit Pincode.');
      return;
    }
    onSave({
      id: initial?.id ?? `addr_${Date.now()}`,
      label: label.trim() || 'Home',
      recipientName: recipientName.trim() || 'Customer',
      phone: phone.replace(/\D/g, '').slice(0, 10) || '9876543210',
      houseFlat: houseFlat.trim(),
      streetArea: streetArea.trim(),
      landmark: landmark.trim(),
      city: city.trim(),
      pincode: pincode.replace(/\D/g, '').slice(0, 6),
      isDefault,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Delivery Address' : 'Add Delivery Address'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[#1F2937]">
            {initial ? 'Edit Address' : 'Add New Address'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close address form"
            className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-3 overflow-y-auto px-5 py-4">
          <div className="flex gap-2">
            {['Home', 'Work', 'Other'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setLabel(tag)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  label === tag
                    ? 'border-[#5D9923] bg-[#EEF7E5] text-[#284D09]'
                    : 'border-gray-200 bg-white text-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Phone (+91)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              House / Flat / Building *
            </label>
            <input
              type="text"
              value={houseFlat}
              onChange={(e) => {
                setHouseFlat(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Flat 304, Palm Residency"
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">
              Street / Area / Locality *
            </label>
            <input
              type="text"
              value={streetArea}
              onChange={(e) => {
                setStreetArea(e.target.value);
                setError(null);
              }}
              placeholder="e.g. 12th Main, Indiranagar"
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Landmark</label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Optional landmark"
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">City *</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Pincode (6 digits) *
              </label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value.replace(/\D/g, '').slice(0, 6));
                  setError(null);
                }}
                placeholder="560038"
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 pt-1 text-xs font-semibold text-gray-700">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="h-4 w-4 accent-[#5D9923]"
            />
            Set as default delivery address
          </label>

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>

        <div className="flex gap-3 border-t border-gray-200 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-bold text-white hover:bg-[#437416]"
          >
            Save Address
          </button>
        </div>
      </form>
    </div>
  );
}

export function AddressPickerModal({
  addresses,
  onSelectDefault,
  onAddAddress,
  onClose,
}: {
  addresses: SavedAddress[];
  onSelectDefault: (id: string) => void;
  onAddAddress: () => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose Delivery Location"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1F2937]">
              Select Delivery Address
            </h2>
            <p className="text-xs text-[#6B7280]">Choose where your 10-minute order arrives</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close address picker"
            className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {addresses.map((addr) => (
            <button
              key={addr.id}
              type="button"
              onClick={() => {
                onSelectDefault(addr.id);
                onClose();
              }}
              className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                addr.isDefault
                  ? 'border-[#5D9923] bg-[#EEF7E5]'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <MapPin
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  addr.isDefault ? 'text-[#5D9923]' : 'text-gray-400'
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#1F2937]">{addr.label}</span>
                  {addr.isDefault && (
                    <span className="rounded bg-[#5D9923] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      DEFAULT
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#4B5563]">{addressShortSummary(addr)}</p>
              </div>
              {addr.isDefault && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#5D9923]" />}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onAddAddress();
          }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#5D9923] bg-[#EEF7E5]/60 py-3 text-sm font-bold text-[#437416] hover:bg-[#EEF7E5]"
        >
          <Plus className="h-4 w-4" />
          Add New Delivery Address
        </button>
      </div>
    </div>
  );
}
