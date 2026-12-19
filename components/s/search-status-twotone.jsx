import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/u/u88txmbwk.css';
import '../../css/i/il4crybxl.css';
import '../../css/j/j4ct5m05n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iaras6but"/><path class="u88txmbwk"/><path class="il4crybxl"/><path class="j4ct5m05n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-twotone"} {...others} />);
}

export default Component;
