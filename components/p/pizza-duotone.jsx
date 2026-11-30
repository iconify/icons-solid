import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ne9bbkb0n.css';
import '../../css/z/zhtq0e5_l.css';
import '../../css/c/co574abcp.css';
import '../../css/p/pz1z3jozy.css';
import '../../css/u/ukf-arbbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ne9bbkb0n"/><path class="zhtq0e5_l"/><path class="co574abcp"/><path class="pz1z3jozy"/><path class="ukf-arbbc"/><path class="ne9bbkb0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pizza-duotone"} {...others} />);
}

export default Component;
