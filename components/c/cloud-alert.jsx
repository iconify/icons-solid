import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kf2s2_uke.css';
import '../../css/h/haezs7p7l.css';
import '../../css/k/kkcg7cbau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="kf2s2_uke"/><path class="haezs7p7l"/><path class="kkcg7cbau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-alert"} {...others} />);
}

export default Component;
