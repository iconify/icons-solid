import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yfjtd7bwe.css';
import '../../css/a/at5khsshs.css';
import '../../css/w/w63kddbyp.css';
import '../../css/m/mti16y02z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k yfjtd7bwe"/><path class="at5khsshs wm-shadow"/><path class="w63kddbyp wm-k"/><path class="mti16y02z wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avocado-engrave"} {...others} />);
}

export default Component;
