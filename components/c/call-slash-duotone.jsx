import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aciymbc4v.css';
import '../../css/p/pblwszb4u.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/n/nzna20bwb.css';
import '../../css/y/yk3p9_bjw.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aciymbc4v"/><path class="pblwszb4u"/><path class="q-l93-bwv"/></g><path class="nzna20bwb"/><path class="yk3p9_bjw"/><path class="nj5_1jday"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-slash-duotone"} {...others} />);
}

export default Component;
