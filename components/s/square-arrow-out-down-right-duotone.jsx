import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ihz3ecgtt.css';
import '../../css/m/mqr7uytzb.css';
import '../../css/d/d9fk16mcc.css';
import '../../css/n/ne_b8wtyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ihz3ecgtt"/><path class="mqr7uytzb"/><path class="d9fk16mcc"/><path class="ne_b8wtyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-out-down-right-duotone"} {...others} />);
}

export default Component;
