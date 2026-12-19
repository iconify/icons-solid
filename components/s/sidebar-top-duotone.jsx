import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v7ks2k1jn.css';
import '../../css/w/wcu83dbud.css';
import '../../css/v/vnptxpimu.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/o/ovpqfw6zq.css';
import '../../css/a/a77q8-9ag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v7ks2k1jn"/><path class="wcu83dbud"/><path class="vnptxpimu"/></g><path class="gwzo1cc5g"/><path class="ovpqfw6zq"/><path class="a77q8-9ag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-top-duotone"} {...others} />);
}

export default Component;
