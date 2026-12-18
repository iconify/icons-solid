import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/h/hktyv9b2e.css';
import '../../css/y/ylehi3hhy.css';
import '../../css/c/cseotjq_n.css';
import '../../css/c/ceqttbbii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="hktyv9b2e"/><path class="ylehi3hhy"/><path class="cseotjq_n"/><path class="ceqttbbii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:remote-control-2"} {...others} />);
}

export default Component;
