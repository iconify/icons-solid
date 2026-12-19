import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tj_5j0b4y.css';
import '../../css/e/edq6z1bxf.css';
import '../../css/m/mwwavcfja.css';
import '../../css/h/hb6djz-ma.css';
import '../../css/t/triwkbcyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tj_5j0b4y"/><path class="edq6z1bxf"/><path class="mwwavcfja"/><path class="hb6djz-ma"/><path class="triwkbcyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen-twotone"} {...others} />);
}

export default Component;
