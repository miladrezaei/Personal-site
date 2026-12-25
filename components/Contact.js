'use client';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import {
  FaTelegram,
  FaGithub,
  FaInstagram,
  FaPaperPlane,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

function Contact() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok || !(await response.json()).sent) {
        setStatus(response.status === 400 ? 'invalid' : 'error');
        return;
      }

      setFormData({ name: '', email: '', message: '' });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setStatus('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      id: 1,
      name: t('social.telegram'),
      icon: FaTelegram,
      link: 'https://t.me/miladrj_dev',
      color: 'from-blue-400 to-blue-600',
      iconColor: 'text-blue-400',
    },
    {
      id: 2,
      name: t('social.github'),
      icon: FaGithub,
      link: 'https://github.com/miladrezaei',
      color: 'from-gray-700 to-gray-900',
      iconColor: 'text-gray-300',
    },
    {
      id: 4,
      name: t('social.instagram'),
      icon: FaInstagram,
      link: 'https://instagram.com/_miladev',
      color: 'from-pink-500 to-purple-600',
      iconColor: 'text-pink-400',
    },
  ];

  const contactInfo = [
    {
      id: 1,
      icon: FaEnvelope,
      title: t('contact.email'),
      value: 'miladjahedwork@gmail.com',
      color: 'text-amber-400',
    },
    {
      id: 2,
      icon: FaPhone,
      title: t('contact.phone'),
      value: '+98 922 751 5303',
      color: 'text-green-400',
    },
    {
      id: 3,
      icon: FaMapMarkerAlt,
      title: t('contact.location'),
      value: t('contact.city'),
      color: 'text-red-400',
    },
  ];

  return (
    <section
      id='contact'
      className='relative py-16 md:py-24 px-4 overflow-hidden'
    >
      <div className='absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'></div>
      <div className='absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-amber-500/10 to-transparent'></div>
      <div className='absolute -top-20 -right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-20 -left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl'></div>

      <div className='max-w-7xl mx-auto relative z-10'>
        <div className='text-center mb-12 md:mb-20'>
          <span
            className='inline-block px-4 py-2 text-sm font-semibold text-amber-400 
                         bg-amber-400/10 rounded-full border border-amber-400/20 mb-4'
          >
            {t('common.touch')}
          </span>
          <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>
            {t('contact.title.prefix')} <span className='text-amber-400'>{t('contact.title.accent')}</span>
          </h2>
          <p className='text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto'>
            {t('contact.intro')}
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20'>
          <div className='order-2 lg:order-1'>
            <div
              className='bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 
                          p-6 md:p-8 shadow-xl'
            >
              <h3 className='text-2xl md:text-3xl font-bold text-white mb-6'>
                {t('contact.form')}
              </h3>

              <form onSubmit={handleSubmit} className='space-y-6'>
                <div className='space-y-2'>
                  <label htmlFor='name' className='block text-slate-300 font-medium'>
                    {t('contact.name')}
                  </label>
                  <input
                    type='text'
                    name='name'
                    id='name'
                    disabled={status === 'sending'}
                    maxLength={80}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 
                             rounded-xl text-white placeholder-slate-500
                             focus:outline-none focus:border-amber-500 focus:ring-1 
                             focus:ring-amber-500 transition-all duration-300'
                    placeholder={t('contact.nameHint')}
                  />
                </div>
                <div className='space-y-2'>
                  <label htmlFor='email' className='block text-slate-300 font-medium'>
                    {t('contact.emailLabel')}
                  </label>
                  <input
                    type='email'
                    dir='ltr'
                    name='email'
                    id='email'
                    disabled={status === 'sending'}
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 
                             rounded-xl text-white placeholder-slate-500
                             focus:outline-none focus:border-amber-500 focus:ring-1 
                             focus:ring-amber-500 transition-all duration-300'
                    placeholder='example@gmail.com'
                  />
                </div>
                <div className='space-y-2'>
                  <label htmlFor='message' className='block text-slate-300 font-medium'>
                    {t('contact.message')}
                  </label>
                  <textarea
                    dir='auto'
                    name='message'
                    id='message'
                    disabled={status === 'sending'}
                    maxLength={4000}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className='w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 
                             rounded-xl text-white placeholder-slate-500 resize-none
                             focus:outline-none focus:border-amber-500 focus:ring-1 
                             focus:ring-amber-500 transition-all duration-300'
                    placeholder={t('contact.messageHint')}
                  ></textarea>
                </div>
                <button
                  type='submit'
                  disabled={status === 'sending'}
                  className='group w-full flex items-center justify-center gap-3 
                           px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 
                           text-white font-semibold rounded-xl hover:from-amber-600 
                           hover:to-amber-700 transition-all duration-300 
                           hover:scale-105 hover:shadow-xl hover:shadow-amber-500/20 
                           active:scale-95'
                >
                  <span>{status === 'sending' ? t('contact.sending') : t('contact.submit')}</span>
                  <FaPaperPlane className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-300' />
                </button>
                <p role='status' className='text-slate-200'>
                  {status === 'sent' && t('contact.sent')}
                  {status === 'invalid' && t('contact.invalid')}
                  {status === 'error' && (
                    <>
                      {t('contact.error')}{' '}
                      <a className='text-amber-400 underline' href='mailto:miladjahedwork@gmail.com'>
                        {t('contact.directLink')}
                      </a>.
                    </>
                  )}
                </p>
              </form>
            </div>
          </div>
          <div className='order-1 lg:order-2'>
            <div className='space-y-8'>
              <div
                className='bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 
                            p-6 md:p-8 shadow-xl'
              >
                <h3 className='text-2xl md:text-3xl font-bold text-white mb-6'>
                  {t('contact.info')}
                </h3>

                <div className='space-y-6'>
                  {contactInfo.map((info) => {
                    const Icon = info.icon;
                    return (
                      <div key={info.id} className='flex items-center gap-4'>
                        <div
                          className={`p-3 rounded-xl bg-slate-900/50 border border-slate-700/50 ${info.color}`}
                        >
                          <Icon className='w-6 h-6' />
                        </div>
                        <div>
                          <p className='text-slate-400 text-sm'>{info.title}</p>
                          <p dir={info.id === 3 ? 'auto' : 'ltr'} className='text-white font-medium break-all'>{info.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div
                className='bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 
                            p-6 md:p-8 shadow-xl'
              >
                <h3 className='text-2xl md:text-3xl font-bold text-white mb-6'>
                  {t('common.connect')}
                </h3>

                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                  {contactMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <a
                        key={method.id}
                        href={method.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className={`group relative overflow-hidden bg-gradient-to-br ${method.color} 
                                 rounded-xl border border-slate-700/50 p-2
                                 transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                      >
                        <div
                          className='absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 
                                      transition-opacity duration-300'
                        ></div>
                        <div className='relative flex flex-col items-center gap-2'>
                          <Icon className={`w-8 h-8 ${method.iconColor}`} />
                          <span className='text-white font-semibold'>
                            {method.name}
                          </span>
                          <span
                            className='text-slate-300 text-sm opacity-0 group-hover:opacity-100 
                                         transition-opacity duration-300'
                          >
                            {t('contact.connect')}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
                <div className='mt-8 pt-6 border-t border-slate-700/50'>
                  <p className='text-slate-300 text-center mb-4'>
                    {t('contact.prefer')}
                  </p>
                  <a
                    href='mailto:miladjahedwork@gmail.com'
                    className='group flex items-center justify-center gap-3 px-6 py-3 
                             bg-gradient-to-r from-slate-700 to-slate-800 
                             border border-slate-600 rounded-xl text-white font-medium
                             hover:from-slate-600 hover:to-slate-700 
                             transition-all duration-300 hover:scale-105'
                  >
                    <SiGmail className='w-5 h-5 text-red-400' />
                    <span>{t('contact.direct')}</span>
                  </a>
                </div>
              </div>
              <div
                className='bg-gradient-to-br from-amber-500/10 to-purple-500/10 
                            rounded-2xl border border-amber-500/20 p-6 text-center'
              >
                <div className='text-amber-400 font-bold text-lg mb-2'>
                  {t('contact.fast')}
                </div>
                <p className='text-slate-300'>
                  {t('contact.response')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
