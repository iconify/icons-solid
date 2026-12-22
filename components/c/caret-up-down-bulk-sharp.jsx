import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.q3jyqv3vf {
  d: path("m7.293 9.293l4-4a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 11H8a1.002 1.002 0 0 1-.707-1.707M13.586 9L12 7.414L10.414 9Zm3.121 5.707l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8 13h8a1.002 1.002 0 0 1 .707 1.707M12 16.586L13.586 15h-3.172Z");
}

.tum9_1boo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.293 9.293l4-4a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 11H8a1.002 1.002 0 0 1-.707-1.707m9.414 5.414l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8 13h8a1.002 1.002 0 0 1 .707 1.707");
}
</style><g class="cuyn6tgcc"><path class="tum9_1boo"/><path class="q3jyqv3vf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-up-down-bulk-sharp"} {...others} />);
}

export default Component;
