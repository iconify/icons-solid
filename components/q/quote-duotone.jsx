import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dc3o8mbeg.css';
import '../../css/t/t9b6xhf-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dc3o8mbeg"/><path class="t9b6xhf-d"/><path class="dc3o8mbeg"/><path class="t9b6xhf-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:quote-duotone"} {...others} />);
}

export default Component;
