import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/umpaxcfzc.css';
import '../../css/t/t6qtf5boa.css';
import '../../css/g/gh0q5mb3i.css';
import '../../css/b/bbk10obyg.css';
import '../../css/i/ic-dwxb0t.css';
import '../../css/i/ixhrlbcyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="umpaxcfzc wm-shadow"/><path class="t6qtf5boa"/><path class="gh0q5mb3i"/><path class="bbk10obyg"/><path class="ic-dwxb0t"/><path class="ixhrlbcyl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-input"} {...others} />);
}

export default Component;
