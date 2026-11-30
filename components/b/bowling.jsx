import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cn6j4j-za.css';
import '../../css/j/jhitfgb_k.css';
import '../../css/y/ywijpucic.css';
import '../../css/p/picpx8b6s.css';
import '../../css/e/e7th0n5zi.css';
import '../../css/q/q5x6hxats.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGfYcWvcTt" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cn6j4j-za"/></mask><mask id="SVGE4UjfQSh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jhitfgb_k"/><path class="ywijpucic"/><path class="picpx8b6s"/></mask></defs><g mask="url(#SVGfYcWvcTt)" transform="translate(-.664 -.664)scale(1.083)"><path class="e7th0n5zi"/></g><g mask="url(#SVGE4UjfQSh)" transform="translate(-.664 -.664)scale(1.083)"><path class="q5x6hxats"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bowling"} {...others} />);
}

export default Component;
