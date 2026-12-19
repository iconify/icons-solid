import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wu-0p6b6p.css';
import '../../css/p/ptfsa7xlm.css';
import '../../css/e/e027i-dtq.css';
import '../../css/i/ixusfmb5a.css';
import '../../css/f/f9ci2g1ox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wu-0p6b6p"/><path class="ptfsa7xlm"/><path class="e027i-dtq"/><path class="ixusfmb5a"/><path class="f9ci2g1ox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gas-station-twotone"} {...others} />);
}

export default Component;
