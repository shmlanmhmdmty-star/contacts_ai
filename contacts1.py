# برنامج إدارة جهات الاتصال

# قاعدة بيانات مبدئية
contacts = {
    'Ali': '778266532',
    'Sami': '73364321'
}

def add_contact(name: str, phone: str) -> bool:
    """إضافة جهة اتصال جديدة."""
    if name in contacts:
        return False
    contacts[name] = phone
    return True

def get_all_contacts() -> dict:
    """الحصول على جميع جهات الاتصال."""
    return contacts

def seach_by_name(keyword: str) -> dict:
    """البحث عن جهة اتصال بالاسم."""
    return {n: p for n, p in contacts.items() if keyword.lower() in n.lower()}

def update_phone(name: str, new_phone: str) -> bool:
    """تحديث رقم هاتف لجهة اتصال موجودة."""
    if name in contacts:
        contacts[name] = new_phone
        return True
    return False

def delete_contact(name: str) -> bool:
    """حذف جهة اتصال."""
    if name in contacts:
        del contacts[name]
        return True
    return False

def is_duplicate_phone(phone: str) -> bool:
    """التحقق مما إذا كان الرقم موجوداً مسبقاً."""
    return phone in contacts.values()

def count_contacts() -> int:
    """إرجاع عدد جهات الاتصال."""
    return len(contacts)

def get_contacts_sorted() -> list:
    """الحصول على قائمة جهات الاتصال مرتبة أبجدياً."""
    return sorted(contacts.items())
