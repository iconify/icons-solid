import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uzzj9obxc.css';
import '../../css/z/z77w-rbir.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/k/ko1w14trt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uzzj9obxc"/><path class="z77w-rbir"/><path class="tgic7sbbo"/><path class="ko1w14trt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-play"} {...others} />);
}

export default Component;
