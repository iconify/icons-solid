import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.h0ktjmcwi {
  fill: currentColor;
  d: path("M5 6.562a3 3 0 0 1 2.272-2.911l5.515-1.379A1.783 1.783 0 0 1 15 4h1a3 3 0 0 1 3 3v13h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 0-1-1h-1v15a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h2ZM10 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Z");
}
</style><path class="h0ktjmcwi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:door-open-fill"} {...others} />);
}

export default Component;
