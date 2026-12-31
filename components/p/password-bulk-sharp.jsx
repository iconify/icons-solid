import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.b06p-pbdc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 18h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.mzxe_vb_c {
  d: path("m8 7.131l1.445-.963a1 1 0 0 1 1.11 1.664L8.803 9l1.752 1.168a1 1 0 0 1-1.11 1.664L8 10.869V13a1 1 0 0 1-2 0v-2.131l-1.445.963a1 1 0 0 1-1.11-1.664L5.197 9L3.445 7.832a1 1 0 0 1 1.11-1.664L6 7.131V5a1 1 0 0 1 2 0Zm10 0l1.445-.963a1 1 0 0 1 1.11 1.664L18.803 9l1.752 1.168a1 1 0 0 1-1.11 1.664L18 10.869V13a1 1 0 0 1-2 0v-2.131l-1.445.963a1 1 0 0 1-1.11-1.664L15.197 9l-1.752-1.168a1 1 0 0 1 1.11-1.664L16 7.131V5a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="b06p-pbdc"/><path class="mzxe_vb_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:password-bulk-sharp"} {...others} />);
}

export default Component;
