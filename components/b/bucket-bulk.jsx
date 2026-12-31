import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ecv6d-sly {
  d: path("M3 11a1 1 0 0 1 0-2h1.061a8 8 0 0 1 7.938-7a8 8 0 0 1 7.94 6.997V9H21a1 1 0 0 1 0 2Zm14.918-2A6.001 6.001 0 0 0 7.759 5.755l-.002.002A5.97 5.97 0 0 0 6.082 9Z");
}

.n7ygitbhf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 9a1.002 1.002 0 0 1 .984 1.179l-1.702 9.358A3 3 0 0 1 15.331 22H8.669a3 3 0 0 1-2.951-2.463l-1.702-9.358A1 1 0 0 1 5 9Z");
}
</style><g class="cuyn6tgcc"><path class="n7ygitbhf"/><path class="ecv6d-sly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bucket-bulk"} {...others} />);
}

export default Component;
