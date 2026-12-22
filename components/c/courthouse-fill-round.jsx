import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.g57lzccjg {
  fill: currentColor;
  d: path("M19 8h-1v8a2 2 0 0 1 2 2v2h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h1v-2a2 2 0 0 1 2-2V8H5a1.424 1.424 0 0 1-.579-2.726l5.548-2.466a5 5 0 0 1 4.062 0l5.548 2.466A1.424 1.424 0 0 1 19 8m-8 0H8v8h3Zm2 0v8h3V8Z");
}
</style><path class="g57lzccjg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:courthouse-fill-round"} {...others} />);
}

export default Component;
