import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cku2tck5u.css';
import '../../css/x/xxb8wzt-k.css';
import '../../css/y/yz5bhj_5u.css';
import '../../css/l/lgu-s5bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cku2tck5u"/><path class="xxb8wzt-k"/><path class="yz5bhj_5u"/><path class="lgu-s5bfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-twotone"} {...others} />);
}

export default Component;
