import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m6yiq15at.css';
import '../../css/t/tiip0wb5h.css';
import '../../css/u/uw3-is6go.css';
import '../../css/j/jlw0pb0nv.css';
import '../../css/s/sdd67rb-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="m6yiq15at"/><path class="tiip0wb5h"/><path class="uw3-is6go"/><path class="jlw0pb0nv"/><path class="sdd67rb-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-branch-minus"} {...others} />);
}

export default Component;
