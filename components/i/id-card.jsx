import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/w/wm48q947l.css';
import '../../css/o/o52_xk69i.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="wm48q947l"/><path class="o52_xk69i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:id-card"} {...others} />);
}

export default Component;
