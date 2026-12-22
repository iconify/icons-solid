import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.jb6v8cb7p {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m6.496 3.132l14 8a.999.999 0 0 1 0 1.736l-14 8A1 1 0 0 1 5 20V4a1 1 0 0 1 1.496-.868");
}

.kyhid4bez {
  d: path("M20.496 11.132a.999.999 0 0 1 0 1.736l-14 8A1 1 0 0 1 5 20V4a1 1 0 0 1 1.496-.868ZM7 5.723v12.554L17.984 12Z");
}
</style><g class="cuyn6tgcc"><path class="jb6v8cb7p"/><path class="kyhid4bez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:play-bulk-sharp"} {...others} />);
}

export default Component;
