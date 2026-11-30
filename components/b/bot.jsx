import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oiqd8ksvz.css';
import '../../css/r/ro9c61b_v.css';
import '../../css/p/ps51hhbmz.css';
import '../../css/v/v0zo86bdo.css';
import '../../css/l/l4ntst2nu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oiqd8ksvz"/><path class="ro9c61b_v"/><path class="ps51hhbmz"/><path class="v0zo86bdo"/><path class="l4ntst2nu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bot"} {...others} />);
}

export default Component;
