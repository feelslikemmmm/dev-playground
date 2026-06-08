// 폼 필드별 핸들러를 커링으로 만들기
const form = { email: '', password: '' };

const handleChange = (field) => (event) => {
  form[field] = event.target.value;
};

handleChange('email')({ target: { value: 'a@b.com' } });
console.log(form);
