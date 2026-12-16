import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/gi26tlbzu.css';
import '../../css/j/jtazsgu3v.css';
import '../../css/x/xlli3_70b.css';
import '../../css/i/ih3jvhcvj.css';
import '../../css/v/vph-4mbdw.css';
import '../../css/w/wdphd8b3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="gi26tlbzu wm-shadow"/><path class="jtazsgu3v"/><path class="xlli3_70b"/><path class="ih3jvhcvj"/><path class="vph-4mbdw wm-shine"/><path class="wdphd8b3t wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:sim-card"} {...others} />);
}

export default Component;
