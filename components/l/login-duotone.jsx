import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e691xjbmm.css';
import '../../css/x/x-6p0kb9v.css';
import '../../css/p/pct_akb_m.css';
import '../../css/g/geoxjtspz.css';
import '../../css/i/ig9fnnb9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e691xjbmm"/><path class="x-6p0kb9v"/></g><path class="pct_akb_m"/><path class="geoxjtspz"/><path class="ig9fnnb9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-duotone"} {...others} />);
}

export default Component;
