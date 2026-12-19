import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/r/rpi0_nb0c.css';
import '../../css/i/i_vw1zb6b.css';
import '../../css/s/ssrcrig4d.css';
import '../../css/v/vbuec_bwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="rpi0_nb0c"/><path class="i_vw1zb6b"/><path class="ssrcrig4d"/><path class="vbuec_bwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ankr-ankr"} {...others} />);
}

export default Component;
