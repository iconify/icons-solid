import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o2-_53b7n.css';
import '../../css/q/qf4342beb.css';
import '../../css/z/zb-u6ciho.css';
import '../../css/k/kl7-8-kgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o2-_53b7n"/><path class="qf4342beb"/><path class="zb-u6ciho"/><path class="kl7-8-kgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gamepad-directional"} {...others} />);
}

export default Component;
