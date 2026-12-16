import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/y/yn4n6ybip.css';
import '../../css/s/svmfumhwt.css';
import '../../css/d/dpc96bc-b.css';
import '../../css/j/jz5mb6b5p.css';
import '../../css/n/nsj6-ssql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGZKFl8qTw" x1="9" x2="15" y1="3" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGZKFl8qTw)" class="wm-k yn4n6ybip"/><path class="svmfumhwt wm-shine"/><path class="dpc96bc-b wm-shine"/><path class="jz5mb6b5p wm-s"/><path class="nsj6-ssql wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:worried"} {...others} />);
}

export default Component;
