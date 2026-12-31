import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ytvhjqbbe {
  fill: currentColor;
  d: path("M6 10.919V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v13h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h1v-5.039c0-.911.414-1.773 1.126-2.342ZM18 6a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3.319l.126-.1a3 3 0 0 1 3.748 0l3 2.4A3 3 0 0 1 16 13.961V19h2Z");
}
</style><path class="ytvhjqbbe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-3-fill"} {...others} />);
}

export default Component;
