import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/m/mmlo3h4vd.css';
import '../../css/g/gxhlpnb4p.css';
import '../../css/y/yxq6_9qwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ij3mhdcrd"/><path class="mmlo3h4vd"/></g><path class="gxhlpnb4p"/><path class="yxq6_9qwy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-duotone"} {...others} />);
}

export default Component;
