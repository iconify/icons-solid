import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c8t0bi4ii.css';
import '../../css/q/q9ola53bp.css';
import '../../css/o/oma9a6bsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c8t0bi4ii"/><path class="q9ola53bp"/><path class="oma9a6bsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-safe-outline"} {...others} />);
}

export default Component;
