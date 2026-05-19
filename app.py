from flask import Flask, render_template, request, redirect, flash
import contacts1 as con

app = Flask(__name__)
app.secret_key = "luxury_contact_manager_secret"

@app.route('/')
def home():
    contacts = con.get_contacts_sorted()
    total = con.count_contacts()
    return render_template('index.html', contacts=contacts, total=total)

@app.route('/add', methods=['POST'])
def add():
    name = request.form.get('name', '').strip()
    phone = request.form.get('phone', '').strip()
    
    if name and phone:
        if con.add_contact(name, phone):
            flash('✅ تم إضافة جهة الاتصال بنجاح', 'success')
        else:
            flash('⚠️ الاسم موجود مسبقاً', 'error')
    else:
        flash('⚠️ الرجاء إدخال الاسم والرقم', 'error')
        
    return redirect('/')

@app.route('/update', methods=['POST'])
def update():
    name = request.form.get('name', '').strip()
    phone = request.form.get('phone', '').strip()
    
    if name and phone:
        if con.update_phone(name, phone):
            flash('✏️ تم تعديل الرقم بنجاح', 'success')
        else:
            flash('❌ الاسم غير موجود', 'error')
    else:
        flash('⚠️ الرجاء إدخال الاسم والرقم', 'error')
            
    return redirect('/')

@app.route('/delete/<name>')
def delete(name):
    if con.delete_contact(name):
        flash('🗑️ تم حذف جهة الاتصال', 'success')
    else:
        flash('❌ الاسم غير موجود', 'error')
        
    return redirect('/')

if __name__ == '__main__':
    app.run(debug=True)