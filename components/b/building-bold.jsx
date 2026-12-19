import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lp_hz0xeh.css';
import '../../css/e/eojbrqbxs.css';
import '../../css/z/z4-lddk5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lp_hz0xeh"/><path class="eojbrqbxs"/><path class="z4-lddk5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-bold"} {...others} />);
}

export default Component;
