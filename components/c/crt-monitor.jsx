import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ea691hbvg.css';
import '../../css/i/inov6u0lw.css';
import '../../css/m/mgfeh9bur.css';
import '../../css/f/ft7cql5ow.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="ea691hbvg"/><path class="inov6u0lw"/><path class="mgfeh9bur"/><path class="ft7cql5ow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:crt-monitor"} {...others} />);
}

export default Component;
