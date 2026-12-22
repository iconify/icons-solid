import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ah1jmlbyw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 20H6a1 1 0 0 1-.707-.293A9.483 9.483 0 0 1 12 3.515a9.482 9.482 0 0 1 6.707 16.192A1 1 0 0 1 18 20");
}

.cuyn6tgcc {
  fill: currentColor;
}

.oq9_nub7i {
  d: path("M15.707 15.293a.999.999 0 1 1-1.414 1.414l-3-3a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="ah1jmlbyw"/><path class="oq9_nub7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:gauge-high-bulk-sharp"} {...others} />);
}

export default Component;
