import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kpr7t703g.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/qdn37bcam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kpr7t703g"/><path class="chm_0_mrt"/></g><path class="g7faa2bnd"/><path class="qdn37bcam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-4-duotone"} {...others} />);
}

export default Component;
