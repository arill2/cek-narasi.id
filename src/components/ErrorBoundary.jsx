import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-6 border-2 border-teal-400 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="#D4FF33" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M6 9L8 11L12 7" stroke="#D4FF33" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-white text-2xl font-serif italic mb-4">Terjadi Kesalahan</h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Maaf, terjadi kesalahan yang tidak terduga. Tim kami sudah diberitahu.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest bg-teal-400 text-gray-900 hover:bg-white transition-all"
              onClick={() => this.setState({ hasError: false, error: null })}
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
