import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tvndvmwzf.css';
import '../../css/w/wmfmbab_u.css';
import '../../css/u/u0s6_qbic.css';
import '../../css/i/ih0b3pdmc.css';
import '../../css/n/nxzmsbczy.css';
import '../../css/z/z39uo7bmo.css';
import '../../css/e/ev96y9b2o.css';
import '../../css/m/m0ah7ebam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tvndvmwzf"/><path class="wmfmbab_u"/></g><path class="u0s6_qbic"/><path class="ih0b3pdmc"/><path class="nxzmsbczy"/><path class="z39uo7bmo"/><path class="ev96y9b2o"/><path class="m0ah7ebam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrow-duotone"} {...others} />);
}

export default Component;
