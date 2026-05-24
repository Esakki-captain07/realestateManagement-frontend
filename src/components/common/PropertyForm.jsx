import { useState } from "react"

const validators = {
    1: (form) => {
        const errors = {}
        if (!form.title.trim())
            errors.title = "Property title is required"
        else if (form.title.trim().length < 10)
            errors.title = "Title must be at least 10 characters"

        if (!form.description.trim())
            errors.description = "Description is required"
        else if (form.description.trim().length < 30)
            errors.description = "Description must be at least 30 characters"

        if (!form.propertyType)
            errors.propertyType = "Select a property type"

        if (!form.propertyMethod)
            errors.propertyMethod = "Select how the property is listed"

        return errors
    },

    2: (form) => {
        const errors = {}

        if (!form.price)
            errors.price = "Price is required"
        else if (Number(form.price) <= 0)
            errors.price = "Enter a valid price"

        if (!form.location.city.trim())
            errors.city = "City is required"

        if (!form.location.state.trim())
            errors.state = "State is required"

        if (!form.location.address.trim())
            errors.address = "Full address is required"

        return errors
    },

    3: (form) => {
        const errors = {}
        if (form.images.length === 0)
            errors.images = "Upload at least one photo"
        return errors
    },
}

const initialForm = {
    title:          "",
    description:    "",
    price:          "",
    propertyType:   "",
    propertyMethod: "",
    location: { city: "", state: "", address: "" },
    facilities:     [],
    images:         [],
}

export function usePropertyForm() {

    const [step,   setStep]   = useState(1)
    const [errors, setErrors] = useState({})
    const [form,   setForm]   = useState(initialForm)

    const isLand = form.propertyType === "land"

    const set       = (name, value) => setForm(p => ({ ...p, [name]: value }))
    const setNested = (group, name, value) =>
        setForm(p => ({ ...p, [group]: { ...p[group], [name]: value } }))

    const handleChange = (e) => {
        set(e.target.name, e.target.value)
        if (errors[e.target.name])
            setErrors(prev => ({ ...prev, [e.target.name]: undefined }))
    }

    const handleLocationChange = (e) => {
        setNested("location", e.target.name, e.target.value)
        if (errors[e.target.name])
            setErrors(prev => ({ ...prev, [e.target.name]: undefined }))
    }

    const toggleFacility = (label) =>
        set("facilities",
            form.facilities.includes(label)
                ? form.facilities.filter(f => f !== label)
                : [...form.facilities, label]
        )

    const addImages = (files) => {
        set("images", [...form.images, ...Array.from(files)])
        if (errors.images)
            setErrors(prev => ({ ...prev, images: undefined }))
    }

    const removeImage = (index) =>
        set("images", form.images.filter((_, i) => i !== index))

    const validate = (targetStep) => {
        const errs = validators[targetStep](form)
        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    const next = () => {
        if (validate(step)) {
            setErrors({})
            setStep(s => Math.min(s + 1, 3))
        }
    }

    const prev = () => {
        setErrors({})
        setStep(s => Math.max(s - 1, 1))
    }

    const resetForm = () => {
        setForm(initialForm)
        setStep(1)
        setErrors({})
    }

    const buildFormData = (userId) => {
        const fd = new FormData()
        fd.append("title",          form.title)
        fd.append("description",    form.description)
        fd.append("price",          form.price)
        fd.append("propertyType",   form.propertyType)
        fd.append("propertyMethod", form.propertyMethod)
        fd.append("location",       JSON.stringify(form.location))
        fd.append("postedBy",       userId)
        form.facilities.forEach(f   => fd.append("facilities", f))
        form.images.forEach(img     => fd.append("images", img))
        return fd
    }

    return {
        step, form, errors, isLand,
        handleChange, handleLocationChange,
        toggleFacility, addImages, removeImage,
        next, prev, buildFormData,
        resetForm,validate
    }
}