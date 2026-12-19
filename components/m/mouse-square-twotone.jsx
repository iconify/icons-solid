import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ep7guybvk.css';
import '../../css/g/g2op99b2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ep7guybvk"/><path class="g2op99b2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-square-twotone"} {...others} />);
}

export default Component;
