import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cl8p0bcag {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 15H9a1.416 1.416 0 0 1-1-2.414L10.586 10a2 2 0 0 1 2.828 0L16 12.586A1.416 1.416 0 0 1 15 15");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nvkcaib3q {
  d: path("M9 15a1.416 1.416 0 0 1-1-2.414L10.586 10a2 2 0 0 1 2.828 0L16 12.586A1.416 1.416 0 0 1 15 15Zm4.586-2L12 11.414L10.414 13Z");
}
</style><g class="cuyn6tgcc"><path class="cl8p0bcag"/><path class="nvkcaib3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-up-bulk-round"} {...others} />);
}

export default Component;
