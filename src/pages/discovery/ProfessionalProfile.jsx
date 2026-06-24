// FILE: src/pages/discovery/ProfessionalProfile.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiStar, FiMapPin, FiBriefcase, FiCheck, FiHeart, FiShare2, FiMessageCircle } from 'react-icons/fi';
import { getProfessionalById, getReviewsByProfessionalId } from '../../data';
import { formatCurrency, formatRating } from '../../utils/formatters';

const ProfessionalProfile = () => {
  const { id } = useParams();
  const professional = getProfessionalById(id);
  const reviews = getReviewsByProfessionalId(id);

  if (!professional) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-text-base mb-2">
            Professional Not Found
          </h2>
          <Link to="/discover" className="text-primary hover:underline">
            Browse Professionals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Banner */}
      <div
        className="h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${professional.bannerImage})` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="bg-white rounded-lg shadow-card p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={professional.avatar}
              alt={professional.name}
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
            />

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-display font-bold text-text-base mb-2 flex items-center gap-2">
                    {professional.name}
                    {professional.isVerified && (
                      <FiCheck className="text-primary bg-primary/10 rounded-full p-1" size={24} />
                    )}
                  </h1>
                  <p className="text-text-muted capitalize">{professional.type}</p>
                </div>

                <div className="flex gap-2">
                  <button className="p-2 border border-border rounded-md hover:bg-surface">
                    <FiHeart size={20} />
                  </button>
                  <button className="p-2 border border-border rounded-md hover:bg-surface">
                    <FiShare2 size={20} />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-text-muted mb-4">
                <span className="flex items-center">
                  <FiMapPin className="mr-2" />
                  {professional.city}, {professional.state}
                </span>
                <span className="flex items-center">
                  <FiBriefcase className="mr-2" />
                  {professional.yearsExperience} years experience
                </span>
                <span className="flex items-center">
                  <FiStar className="mr-2 text-warning fill-current" />
                  {formatRating(professional.rating)} ({professional.reviewCount} reviews)
                </span>
              </div>

              <p className="text-text-base mb-4">{professional.bio}</p>

              <div className="flex flex-wrap gap-2">
                {professional.specializations.slice(0, 5).map((spec) => (
                  <span key={spec} className="badge badge-primary">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="card-base">
              <h2 className="text-2xl font-semibold text-text-base mb-4">About</h2>
              <p className="text-text-muted">{professional.bio}</p>
              
              <div className="mt-6">
                <h3 className="font-semibold text-text-base mb-2">Education</h3>
                <p className="text-text-muted">{professional.education}</p>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold text-text-base mb-2">Certifications</h3>
                <ul className="list-disc list-inside text-text-muted">
                  {professional.certifications.map((cert, i) => (
                    <li key={i}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div className="card-base">
              <h2 className="text-2xl font-semibold text-text-base mb-6">
                Reviews ({reviews.length})
              </h2>
              <div className="space-y-4">
                {reviews.slice(0, 5).map((review) => (
                  <div key={review.id} className="border-b border-border pb-4 last:border-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                        {review.clientName[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-text-base">{review.clientName}</p>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              size={14}
                              className={i < review.rating ? 'text-warning fill-current' : 'text-border'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-text-muted">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card-base sticky top-24">
              <h3 className="text-xl font-semibold text-text-base mb-4">
                Book Consultation
              </h3>

              <div className="mb-6">
                <p className="text-sm text-text-muted mb-1">Starting from</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(professional.startingRate)}
                  <span className="text-base font-normal text-text-muted">
                    /{professional.rateType}
                  </span>
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  to={`/booking/${professional.id}`}
                  className="btn-primary w-full"
                >
                  Book Consultation
                </Link>
                <Link
                  to="/messages"
                  className="btn-outline w-full flex items-center justify-center"
                >
                  <FiMessageCircle className="mr-2" />
                  Send Message
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-text-muted mb-2">
                  <span className="font-semibold text-text-base">
                    {professional.projectsCompleted}
                  </span>{' '}
                  projects completed
                </p>
                <p className="text-sm text-text-muted">
                  Typically responds in{' '}
                  <span className="font-semibold text-text-base">
                    {professional.responseTime} hours
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalProfile;
