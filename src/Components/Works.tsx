import PickMeals from "../assets/pick-meals-image.png";
import ChooseMeals from "../assets/choose-image.png";
import DeliveryMeals from "../assets/delivery-image.png";

const Works = () => {
  const workInfoData = [
    {
      image: PickMeals,
      title: "Pick Meals",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis non consectetur mi. Etiam venenatis elit vel felis varius congue.",
    },
    {
      image: ChooseMeals,
      title: "Choose How Often",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis non consectetur mi. Etiam venenatis elit vel felis varius congue.",
    },
    {
      image: DeliveryMeals,
      title: "Fast Delivery",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis non consectetur mi. Etiam venenatis elit vel felis varius congue.",
    },
  ];

  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How it works</h1>
        <p className="primary-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis non
          consectetur mi. Etiam venenatis elit vel felis varius congue.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info">
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;
