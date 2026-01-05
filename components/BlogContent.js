import { useMediaQuery } from "@/hooks/useMediaQuery";
import "../css/BlogContent.css";
import AuthorCarousel from "./AuthorCarousel";

export default function BlogContent() {
  const isDesktop = useMediaQuery("(min-width: 1025px)");

  return (
    <>
      <article className="content">
        <p className="content__lead">
          Discover exercises that target every muscle group, helping you build
          strength and endurance. Perfect for beginners and seasoned gym-goers
          alike.{" "}
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus{" "}
        </p>

        <p>
          mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
          sem. Nulla consequat massa quis enim.{" "}
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus{" "}
        </p>
        <div className="divider" />
        <p className="content__highlight">
          With over a decade of experience in the fitness industry, Alex
          specializes in strength training and functional fitness. Certified by
          NASM and known for his motivational style, Alex designs workout
          programs that are both challenging and achievable. His passion lies in
          helping clients build strength and confidence through personalized
          training routines. Outside the gym, Alex is an avid runner and enjoys
          outdoor adventures.{" "}
        </p>
        <div className="divider" />
        <p>
          With over a decade of experience in the fitness industry, Alex
          specializes in strength training and functional fitness. Certified by
          NASM and known for his motivational style, Alex designs workout
          programs that are both challenging and achievable. His passion lies in
          helping clients build strength and confidence through personalized
          training routines. Outside the gym, Alex is an avid runner and enjoys
          outdoor adventures.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus{" "}
        </p>
        <p>
          mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
          sem. Nulla consequat massa quis enim.{" "}
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus{" "}
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus{" "}
        </p>

        {isDesktop && <AuthorCarousel />}
        <div className="divider" />
      </article>
    </>
  );
}
