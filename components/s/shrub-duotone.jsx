import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xhhk44bxb.css';
import '../../css/r/ry3ixfbip.css';
import '../../css/j/jh9vsn9vr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xhhk44bxb"/><path class="ry3ixfbip"/><path class="jh9vsn9vr"/><path class="xhhk44bxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shrub-duotone"} {...others} />);
}

export default Component;
