import * as React from "react";
import { toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/RemoveCircleOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import * as styled from "./ClockListModalStyles";
import {
  type ClockListFormData,
  type ClockListModalProps,
} from "./ClockListModal.types";

const maxItemLength = 24;

const ClockListModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  shiftOptions,
  employees,
  locations,
  fetchShifts,
}: ClockListModalProps) => {
  const [formData, setFormData] = React.useState<ClockListFormData>({
    id: initialData?.id ?? "",
    companyId: initialData?.companyId ?? "",
    shiftId: initialData?.shiftId ?? "",
    items: initialData?.items ?? [{ label: "" }],
    enabled: initialData?.enabled ?? true,
    header: initialData?.header ?? "",
    body: initialData?.body ?? "",
    footer: initialData?.footer ?? "",
    button: initialData?.button ?? "",
    sections: initialData?.sections ?? "",
  });

  const inputRefs: React.MutableRefObject<Array<HTMLInputElement | undefined>> =
    React.useRef<Array<HTMLInputElement | undefined>>([]);

  React.useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.id ?? "",
        companyId: initialData.companyId ?? "",
        shiftId: initialData.shiftId ?? "",
        items: initialData.items ?? [{ label: "" }],
        enabled: initialData.enabled ?? true,
        header: initialData.header ?? "",
        body: initialData.body ?? "",
        footer: initialData.footer ?? "",
        button: initialData.button ?? "",
        sections: initialData.sections ?? "",
      });
    }
  }, [initialData]);

  const updateFormData = (updates: Partial<ClockListFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target as HTMLInputElement;
      const checked = (e.target as HTMLInputElement).checked;

      if (name === "employeId" || name === "locationId") {
        fetchShifts(
          name === "locationId" ? value : undefined,
          name === "employeId" ? value : undefined
        );
      } else {
        updateFormData({ [name]: type === "checkbox" ? checked : value });
      }
    },
    [fetchShifts]
  );

  const handleItemChange = React.useCallback(
    (index: number, value: string) => {
      if (value.length <= maxItemLength) {
        const newItems = formData.items.map((item, i) =>
          i === index ? { ...item, label: value.trimStart() } : item
        );
        updateFormData({ items: newItems });

        setTimeout(() => {
          inputRefs.current[index]?.focus();
        }, 0);
      } else {
        toast.warn(
          `The item cannot be longer than ${maxItemLength} characters.`
        );
      }
    },
    [formData.items]
  );

  const addItem = React.useCallback(() => {
    updateFormData({ items: [...formData.items, { label: "" }] });
  }, [formData.items]);

  const removeItem = React.useCallback(
    (index: number) => {
      if (formData.items.length > 1) {
        const newItems = formData.items.filter((_, i) => i !== index);
        updateFormData({ items: newItems });
      }
    },
    [formData.items]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.header.trim() || !formData.body.trim()) {
      toast.error("Header and Body fields are required.");
      return;
    }

    const hasInvalidItems = formData.items.some(
      (item) => item.label.length > maxItemLength
    );
    if (hasInvalidItems) {
      toast.error(
        `Please make sure all items have a maximum of ${maxItemLength} characters.`
      );
      return;
    }

    onSubmit(formData);
    setFormData({
      companyId: initialData?.companyId ?? "",
      shiftId: initialData?.shiftId ?? "",
      items: [{ label: "" }],
      enabled: true,
      header: "",
      body: "",
      footer: "",
      button: "",
      sections: "",
    });
    onClose();
  };

  return (
    <styled.ModalOverlay isOpen={isOpen}>
      <styled.ModalContainer>
        <form onSubmit={handleSubmit}>
          <FormRow label='Location'>
            <styled.Select
              id='locationId'
              name='locationId'
              // value={formData.locationId}
              onChange={handleChange}
              required
            >
              <option value=''>Select a Location</option>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {`${location.name}`}
                </option>
              ))}
            </styled.Select>
          </FormRow>

          <FormRow label='Staff'>
            <styled.Select
              id='employeId'
              name='employeId'
              // value={formData.employeId}
              onChange={handleChange}
              required
            >
              <option value=''>Select a staff</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {`${employee.firstName} ${employee.lastName}`}
                </option>
              ))}
            </styled.Select>
          </FormRow>

          {/* Shift Dropdown */}
          <FormRow label='Shift'>
            <styled.Select
              id='shiftId'
              name='shiftId'
              value={formData.shiftId}
              onChange={handleChange}
              required
            >
              <option value=''>Select a shift</option>
              {shiftOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </styled.Select>
          </FormRow>

          <FormRow label='Header' required>
            <styled.TextField
              name='header'
              value={formData.header}
              onChange={handleChange}
              placeholder='Header text'
              required
            />
          </FormRow>

          <FormRow label='Body' required>
            <styled.TextField
              name='body'
              value={formData.body}
              onChange={handleChange}
              placeholder='Body text'
              required
            />
          </FormRow>

          <FormRow label='Footer'>
            <styled.TextField
              name='footer'
              value={formData.footer}
              onChange={handleChange}
              placeholder='Footer text'
            />
          </FormRow>

          <FormRow label='Button'>
            <styled.TextField
              name='button'
              value={formData.button}
              onChange={handleChange}
              placeholder='Button text'
            />
          </FormRow>

          <FormRow label='Sections'>
            <styled.TextField
              name='sections'
              value={formData.sections}
              onChange={handleChange}
              placeholder='Sections text'
            />
          </FormRow>

          {/* Items List */}
          <FormRow label='Checklist Items'>
            <styled.ItemsContainer>
              {formData.items.map((item, index) => (
                <styled.ItemRow key={`item-${index}`}>
                  <styled.TextField
                    ref={(el: HTMLInputElement) => {
                      // inputRefs.current[index] = el;
                      if (inputRefs.current?.[index]) {
                        inputRefs.current[index] = el;
                      }
                    }}
                    value={item.label}
                    onChange={(e) => {
                      handleItemChange(index, e.target.value);
                    }}
                    placeholder='Item label'
                    required
                    maxLength={maxItemLength}
                  />
                  <IconButton
                    onClick={() => {
                      removeItem(index);
                    }}
                    disabled={formData.items.length <= 1}
                  >
                    <RemoveIcon fontSize='small' />
                  </IconButton>
                </styled.ItemRow>
              ))}
              <styled.AddItemButton
                startIcon={<AddIcon />}
                onClick={addItem}
                size='small'
              >
                Add Item
              </styled.AddItemButton>
            </styled.ItemsContainer>
          </FormRow>

          {/* Enabled Checkbox */}
          <FormRow label=''>
            <label>
              <input
                type='checkbox'
                name='enabled'
                checked={formData.enabled}
                onChange={handleChange}
              />
              <span style={{ marginLeft: "0.8rem" }}>Enabled</span>
            </label>
          </FormRow>

          {/* Footer Buttons */}
          <styled.ModalFooter>
            <styled.SecondaryButton onClick={onClose}>
              Cancel
            </styled.SecondaryButton>
            <styled.PrimaryButton type='submit'>Save</styled.PrimaryButton>
          </styled.ModalFooter>
        </form>
      </styled.ModalContainer>
    </styled.ModalOverlay>
  );
};

const FormRow = ({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) => (
  <styled.FormRow>
    <label>
      {label} {required && <span style={{ color: "red" }}>* required</span>}
    </label>
    {children}
  </styled.FormRow>
);

export default ClockListModal;
