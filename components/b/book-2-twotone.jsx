import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6u0hp_mo.css';
import '../../css/f/fluf7fb9x.css';
import '../../css/y/yi7wlb5cx.css';
import '../../css/j/j1h7dtbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j6u0hp_mo"/><path class="fluf7fb9x"/><path class="yi7wlb5cx"/><path class="j1h7dtbmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-2-twotone"} {...others} />);
}

export default Component;
