import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cw4w7abpd.css';
import '../../css/d/ddg89q_or.css';
import '../../css/p/p47e7s_wn.css';
import '../../css/g/g56666b9x.css';
import '../../css/y/y7oixpbmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cw4w7abpd wm-shadow"/><path class="ddg89q_or wm-shadow"/><path class="p47e7s_wn"/><path class="g56666b9x"/><path class="y7oixpbmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:beer"} {...others} />);
}

export default Component;
