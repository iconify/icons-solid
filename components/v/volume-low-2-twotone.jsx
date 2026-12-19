import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lwnn0kbti.css';
import '../../css/d/dpyvrqb-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="lwnn0kbti"/><path class="dpyvrqb-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-low-2-twotone"} {...others} />);
}

export default Component;
