import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z17nxql6g.css';
import '../../css/q/qmiiu9t3e.css';
import '../../css/m/mwihb58bj.css';
import '../../css/z/zyl0ymbcm.css';
import '../../css/v/v-ro71b9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z17nxql6g"/><path class="qmiiu9t3e"/></g><path class="mwihb58bj"/><path class="zyl0ymbcm"/><path class="v-ro71b9k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-expired-duotone"} {...others} />);
}

export default Component;
