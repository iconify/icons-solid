import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.s5b1b9vdx {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5Zm-2 15a3 3 0 1 1-6 0a.997.997 0 0 1 1-1a1 1 0 0 1 1 1a1 1 0 0 0 2 0v-4a1 1 0 0 1 2 0Zm5-3c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592c-.599.505-1.373.704-2.145.704h-2a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534c-.232-.196-.563-.233-.855-.233c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C14.454 14.199 15.228 14 16 14h2a1 1 0 0 1 0 2Z");
}
</style><path class="s5b1b9vdx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-js-fill-sharp"} {...others} />);
}

export default Component;
