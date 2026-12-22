import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/u8snxzbee.css';
import '../../css/e/e_gbr-wzz.css';
import '../../css/c/cbf9dg3-f.css';
import '../../css/i/imgdvhqou.css';
import '../../css/x/xawbbvbko.css';
import '../../css/r/rd08s0dse.css';
import '../../css/e/ex_da8bhe.css';
import '../../css/o/o_xx4ta5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="u8snxzbee"/><path class="e_gbr-wzz"/><path class="cbf9dg3-f"/><path class="imgdvhqou"/><path class="xawbbvbko"/><path class="rd08s0dse"/><path class="ex_da8bhe"/><path class="o_xx4ta5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-call"} {...others} />);
}

export default Component;
