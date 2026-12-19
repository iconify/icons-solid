import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vwyuxfbjt.css';
import '../../css/w/w6v962x2h.css';
import '../../css/i/ib164qb-i.css';
import '../../css/o/ouo9rs0hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vwyuxfbjt"/><path class="w6v962x2h"/><path class="ib164qb-i"/><path class="ouo9rs0hc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-2-broken"} {...others} />);
}

export default Component;
