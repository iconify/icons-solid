import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gzlob5-6v.css';
import '../../css/k/k53sl4b_g.css';
import '../../css/d/d5-cknl2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gzlob5-6v wm-k"/><path class="k53sl4b_g wm-k"/><path class="d5-cknl2s wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pichkari-solid"} {...others} />);
}

export default Component;
