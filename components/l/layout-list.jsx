import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aloe9vdpv.css';
import '../../css/z/zhs978wzp.css';
import '../../css/v/vru5hxbtk.css';
import '../../css/l/lhfyajesd.css';
import '../../css/w/wvb2y3beb.css';
import '../../css/x/xpuf82b8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="aloe9vdpv"/><path class="zhs978wzp"/><path class="vru5hxbtk"/><path class="lhfyajesd"/><path class="wvb2y3beb"/><path class="xpuf82b8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:layout-list"} {...others} />);
}

export default Component;
