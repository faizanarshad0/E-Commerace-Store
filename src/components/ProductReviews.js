import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../features/notifications/notificationsSlice';

const ProductReviews = ({ product }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: 'John D.',
      rating: 5,
      comment: 'Excellent product! Highly recommended.',
      date: '2024-01-15',
      helpful: 12,
      images: [],
    },
    {
      id: 2,
      user: 'Sarah M.',
      rating: 4,
      comment: 'Good quality, fast delivery. Worth the price.',
      date: '2024-01-10',
      helpful: 8,
      images: [],
    },
    {
      id: 3,
      user: 'Mike R.',
      rating: 5,
      comment: 'Perfect! Exactly what I was looking for.',
      date: '2024-01-05',
      helpful: 15,
      images: [],
    },
  ]);

  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: '',
    images: [],
  });

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [questions, setQuestions] = useState([
    {
      id: 1,
      user: 'Alex K.',
      question: 'What is the material quality like?',
      date: '2024-01-12',
      answer: 'The material is very durable and feels premium.',
      answeredBy: 'Store Owner',
      answerDate: '2024-01-13',
    },
    {
      id: 2,
      user: 'Emma L.',
      question: 'Does this come with warranty?',
      date: '2024-01-08',
      answer: null,
    },
  ]);

  const [newQuestion, setNewQuestion] = useState('');
  const dispatch = useDispatch();

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    const review = {
      id: Date.now(),
      user: 'You',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
      images: newReview.images,
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '', images: [] });
    setShowReviewForm(false);

    dispatch(addNotification({
      type: 'success',
      message: 'Review submitted successfully!',
      duration: 3000,
    }));
  };

  const handleSubmitQuestion = (e) => {
    e.preventDefault();
    
    const question = {
      id: Date.now(),
      user: 'You',
      question: newQuestion,
      date: new Date().toISOString().split('T')[0],
      answer: null,
    };

    setQuestions([question, ...questions]);
    setNewQuestion('');

    dispatch(addNotification({
      type: 'success',
      message: 'Question submitted successfully!',
      duration: 3000,
    }));
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              ...styles.star,
              ...(star <= rating ? styles.starFilled : {}),
              ...(interactive ? styles.starInteractive : {}),
            }}
            onClick={interactive ? () => onRatingChange(star) : undefined}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Customer Reviews</h3>
        <div style={styles.ratingOverview}>
          <div style={styles.averageRating}>
            <span style={styles.ratingNumber}>{averageRating.toFixed(1)}</span>
            {renderStars(Math.round(averageRating))}
            <span style={styles.reviewCount}>({reviews.length} reviews)</span>
          </div>
        </div>
      </div>

      <div style={styles.actions}>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          style={styles.writeReviewButton}
        >
          Write a Review
        </button>
      </div>

      {showReviewForm && (
        <form onSubmit={handleSubmitReview} style={styles.reviewForm}>
          <h4>Write Your Review</h4>
          
          <div style={styles.formGroup}>
            <label>Rating:</label>
            {renderStars(newReview.rating, true, (rating) => 
              setNewReview({...newReview, rating})
            )}
          </div>

          <div style={styles.formGroup}>
            <label>Your Review:</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              placeholder="Share your experience with this product..."
              style={styles.textarea}
              required
            />
          </div>

          <div style={styles.formActions}>
            <button type="submit" style={styles.submitButton}>
              Submit Review
            </button>
            <button
              type="button"
              onClick={() => setShowReviewForm(false)}
              style={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div style={styles.reviewsList}>
        {reviews.map((review) => (
          <div key={review.id} style={styles.review}>
            <div style={styles.reviewHeader}>
              <div style={styles.reviewUser}>
                <strong>{review.user}</strong>
                <span style={styles.reviewDate}>{review.date}</span>
              </div>
              {renderStars(review.rating)}
            </div>
            
            <p style={styles.reviewComment}>{review.comment}</p>
            
            <div style={styles.reviewFooter}>
              <button style={styles.helpfulButton}>
                👍 Helpful ({review.helpful})
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.questionsSection}>
        <h4 style={styles.questionsTitle}>Questions & Answers</h4>
        
        <form onSubmit={handleSubmitQuestion} style={styles.questionForm}>
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Ask a question about this product..."
            style={styles.questionInput}
          />
          <button type="submit" style={styles.askButton}>Ask</button>
        </form>

        <div style={styles.questionsList}>
          {questions.map((qa) => (
            <div key={qa.id} style={styles.question}>
              <div style={styles.questionHeader}>
                <strong>Q: {qa.question}</strong>
                <span style={styles.questionMeta}>by {qa.user} on {qa.date}</span>
              </div>
              
              {qa.answer && (
                <div style={styles.answer}>
                  <strong>A: {qa.answer}</strong>
                  <span style={styles.answerMeta}>
                    by {qa.answeredBy} on {qa.answerDate}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    marginTop: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    margin: 0,
    fontSize: 20,
    color: '#333',
  },
  ratingOverview: {
    textAlign: 'right',
  },
  averageRating: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  ratingNumber: {
    fontSize: 24,
    fontWeight: 700,
    color: '#333',
  },
  reviewCount: {
    color: '#666',
    fontSize: 14,
  },
  stars: {
    display: 'flex',
    gap: 2,
  },
  star: {
    fontSize: 20,
    color: '#ddd',
    cursor: 'default',
  },
  starFilled: {
    color: '#ffc107',
  },
  starInteractive: {
    cursor: 'pointer',
  },
  actions: {
    marginBottom: 20,
  },
  writeReviewButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
  reviewForm: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 15,
  },
  textarea: {
    width: '100%',
    minHeight: 100,
    padding: 10,
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: 14,
    resize: 'vertical',
  },
  formActions: {
    display: 'flex',
    gap: 10,
  },
  submitButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  reviewsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  review: {
    borderBottom: '1px solid #eee',
    paddingBottom: 20,
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewUser: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  reviewDate: {
    fontSize: 12,
    color: '#666',
  },
  reviewComment: {
    margin: '10px 0',
    lineHeight: 1.5,
    color: '#333',
  },
  reviewFooter: {
    display: 'flex',
    gap: 10,
  },
  helpfulButton: {
    background: 'none',
    border: '1px solid #ddd',
    padding: '5px 10px',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: 12,
  },
  questionsSection: {
    marginTop: 30,
    paddingTop: 20,
    borderTop: '2px solid #eee',
  },
  questionsTitle: {
    margin: '0 0 15px 0',
    fontSize: 18,
    color: '#333',
  },
  questionForm: {
    display: 'flex',
    gap: 10,
    marginBottom: 20,
  },
  questionInput: {
    flex: 1,
    padding: 10,
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: 14,
  },
  askButton: {
    padding: '10px 20px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
  },
  questionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  question: {
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  questionHeader: {
    marginBottom: 10,
  },
  questionMeta: {
    fontSize: 12,
    color: '#666',
    display: 'block',
    marginTop: 5,
  },
  answer: {
    marginTop: 10,
    paddingTop: 10,
    borderTop: '1px solid #ddd',
  },
  answerMeta: {
    fontSize: 12,
    color: '#666',
    display: 'block',
    marginTop: 5,
  },
};

export default ProductReviews;