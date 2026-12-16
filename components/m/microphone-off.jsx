import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/l/l013axbhw.css';
import '../../css/s/swn2d0b1a.css';
import '../../css/l/lxsvzh-sb.css';
import '../../css/c/c9ydd_xjw.css';
import '../../css/a/abi42jt6i.css';
import '../../css/e/efft2aczg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="l013axbhw wm-shadow"/><path class="swn2d0b1a wm-shadow"/><path class="lxsvzh-sb wm-k"/><path class="c9ydd_xjw wm-k"/><path class="abi42jt6i wm-s"/><path class="efft2aczg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:microphone-off"} {...others} />);
}

export default Component;
