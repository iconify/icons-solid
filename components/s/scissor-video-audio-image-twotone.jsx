import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/naalzxt1x.css';
import '../../css/l/l3iihjbwy.css';
import '../../css/k/kv2fms3jt.css';
import '../../css/o/oepco3b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="naalzxt1x"/><path class="l3iihjbwy"/><path class="kv2fms3jt"/><path class="oepco3b5h"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-video-audio-image-twotone"} {...others} />);
}

export default Component;
