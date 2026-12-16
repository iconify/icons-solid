import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k_lo46bdk.css';
import '../../css/b/b97rare4h.css';
import '../../css/j/jibr4pb3h.css';
import '../../css/b/bhbsdhb0m.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="k_lo46bdk"/><path class="b97rare4h wm-shine"/><path class="jibr4pb3h wm-k"/><path class="bhbsdhb0m wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hammer"} {...others} />);
}

export default Component;
