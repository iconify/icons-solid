import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lnmgr1bqm.css';
import '../../css/r/rk9lfqbdp.css';
import '../../css/j/jzcy0bb_o.css';
import '../../css/k/km8mxab2j.css';
import '../../css/t/twab42bro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lnmgr1bqm"/><path class="rk9lfqbdp"/></g><path class="jzcy0bb_o"/><path class="km8mxab2j"/><path class="twab42bro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-edit-duotone"} {...others} />);
}

export default Component;
