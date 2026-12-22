import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/c/cyq7jkb2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="cyq7jkb2p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heart-circle"} {...others} />);
}

export default Component;
