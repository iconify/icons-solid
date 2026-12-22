import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k5_nzzb_s.css';
import '../../css/t/tjge36mtp.css';
import '../../css/o/ol4i1vbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k5_nzzb_s"/><path class="tjge36mtp"/><path class="ol4i1vbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:video-off"} {...others} />);
}

export default Component;
