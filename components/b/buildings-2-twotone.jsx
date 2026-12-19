import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/q_-8qynyg.css';
import '../../css/k/k13b7ubii.css';
import '../../css/l/lr-oqhevt.css';
import '../../css/m/mweilib4c.css';
import '../../css/c/c-bj8vq8g.css';
import '../../css/x/x-21zwayg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="q_-8qynyg"/><path class="k13b7ubii"/><path class="lr-oqhevt"/><path class="mweilib4c"/><path class="c-bj8vq8g"/><path class="x-21zwayg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buildings-2-twotone"} {...others} />);
}

export default Component;
