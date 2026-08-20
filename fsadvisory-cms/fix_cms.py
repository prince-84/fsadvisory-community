import re

path = r"d:\fsadvisory\fsadvisory-cms\src\app\pages\[id]\page.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Fix SunEditor onChange
def replace_suneditor(match):
    field = match.group(1)
    return f"""onChange={{(content) => {{
                          setFormData(prev => ({{
                            ...prev,
                            meta_data: {{ ...(prev.meta_data || {{}}), {field}: content }}
                          }}));
                        }}}}"""

pattern = r"""onChange=\{\(content\) => \{\s*setFormData\(\{\s*\.\.\.formData,\s*meta_data:\s*\{\s*\.\.\.formData\.meta_data,\s*([a-zA-Z0-9_]+):\s*content\s*\}\s*\}\);\s*\}\}"""
new_content = re.sub(pattern, replace_suneditor, content)

# Fix array handlers
new_content = new_content.replace(
    "const handleAddPin = () => {\n    const newPins = [...(formData.meta_data.location_pins || []), { title: '', price: '', top: '50', left: '50', align: 'left' }];\n    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_pins: newPins } });\n  };",
    "const handleAddPin = () => {\n    setFormData(prev => ({ ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: [...((prev.meta_data || {}).location_pins || []), { title: '', price: '', top: '50', left: '50', align: 'left' }] } }));\n  };"
)

new_content = new_content.replace(
    "const handleRemovePin = (index: number) => {\n    const newPins = (formData.meta_data.location_pins || []).filter((_: any, i: number) => i !== index);\n    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_pins: newPins } });\n  };",
    "const handleRemovePin = (index: number) => {\n    setFormData(prev => ({ ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: ((prev.meta_data || {}).location_pins || []).filter((_: any, i: number) => i !== index) } }));\n  };"
)

new_content = new_content.replace(
    "const handlePinChange = (index: number, field: string, value: string) => {\n    const newPins = [...(formData.meta_data.location_pins || [])];\n    newPins[index] = { ...newPins[index], [field]: value };\n    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_pins: newPins } });\n  };",
    "const handlePinChange = (index: number, field: string, value: string) => {\n    setFormData(prev => {\n      const newPins = [...((prev.meta_data || {}).location_pins || [])];\n      newPins[index] = { ...newPins[index], [field]: value };\n      return { ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: newPins } };\n    });\n  };"
)


with open(path, "w", encoding="utf-8") as f:
    f.write(new_content)
