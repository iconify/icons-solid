import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bn584pbiz {
  fill: currentColor;
  d: path("M15.997 2H16a1 1 0 0 1 .981.804l.865 4.327c.131.654.04 1.333-.258 1.93L16.618 11H7.382l-.97-1.939a3 3 0 0 1-.258-1.93l.865-4.327A1 1 0 0 1 9 3c0 .796.316 1.559.879 2.121A3 3 0 0 0 15 3a1 1 0 0 1 .997-1m3.906 16.766A2.178 2.178 0 0 1 18 22H6a2.176 2.176 0 0 1-1.903-3.234L7.3 13h9.4Z");
}
</style><path class="bn584pbiz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:dress-fill"} {...others} />);
}

export default Component;
