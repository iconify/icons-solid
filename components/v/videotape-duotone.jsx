import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/m/mqtixbwqo.css';
import '../../css/e/em9hcab7l.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/r/r-_aov_4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="mqtixbwqo"/><path class="em9hcab7l"/><path class="l0v-b4kbr"/><path class="r-_aov_4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:videotape-duotone"} {...others} />);
}

export default Component;
