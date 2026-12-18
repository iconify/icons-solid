import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rfxq6-bpy.css';
import '../../css/k/k8_-1abwd.css';
import '../../css/f/f5c5ogz9s.css';
import '../../css/x/xk8xpbhfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rfxq6-bpy"/><path class="k8_-1abwd"/><path class="f5c5ogz9s"/><path class="xk8xpbhfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:network"} {...others} />);
}

export default Component;
