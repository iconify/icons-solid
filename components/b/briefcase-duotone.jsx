import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/m9gs-ci8r.css';
import '../../css/i/idryp1zdf.css';
import '../../css/w/wfo1cmxtc.css';
import '../../css/r/re-crh_xk.css';
import '../../css/t/t2v4yz0cc.css';
import '../../css/u/u-1cfsb9j.css';
import '../../css/c/cgs7smawb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="m9gs-ci8r"/><path class="idryp1zdf"/></g><path class="wfo1cmxtc"/><path class="re-crh_xk"/><path class="t2v4yz0cc"/><path class="u-1cfsb9j"/><path class="cgs7smawb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:briefcase-duotone"} {...others} />);
}

export default Component;
