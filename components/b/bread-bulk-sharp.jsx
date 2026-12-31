import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a7mcshb9s {
  d: path("M13 4h5c1.064 0 2.078.418 2.828 1.172c1.897 1.897 1.394 5.047-.828 6.434V19a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-8a1 1 0 0 1 .615-.923A2.25 2.25 0 0 0 15 8a2 2 0 0 0-2-2a1 1 0 0 1 0-2m3.465 2c1.12 1.943.411 4.435-1.465 5.606V18h3v-7a1 1 0 0 1 .615-.923a2.2 2.2 0 0 0 1.007-.829c.723-1.086.383-2.572-.844-3.091A2 2 0 0 0 18 6Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.mo91cu7cy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4h12c1.064 0 2.078.418 2.828 1.172c1.897 1.897 1.394 5.047-.828 6.434V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7.394c-2.222-1.387-2.725-4.537-.828-6.434a4 4 0 0 1 1.271-.857A4 4 0 0 1 6 4");
}
</style><g class="cuyn6tgcc"><path class="mo91cu7cy"/><path class="a7mcshb9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bread-bulk-sharp"} {...others} />);
}

export default Component;
