import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vb6u1lbym.css';
import '../../css/w/wcx5igbpn.css';
import '../../css/s/s2m4occtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vb6u1lbym"/><path class="wcx5igbpn"/><path class="s2m4occtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:camera-off"} {...others} />);
}

export default Component;
