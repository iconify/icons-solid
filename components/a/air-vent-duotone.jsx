import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yqrp25d8s.css';
import '../../css/s/s-ginubjn.css';
import '../../css/n/nra-g8b4m.css';
import '../../css/f/f8gsx7b5s.css';
import '../../css/x/x-g2m3u4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yqrp25d8s"/><path class="s-ginubjn"/><path class="nra-g8b4m"/><path class="f8gsx7b5s"/><path class="x-g2m3u4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:air-vent-duotone"} {...others} />);
}

export default Component;
