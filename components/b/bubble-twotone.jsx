import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/f/fpapavbux.css';
import '../../css/v/vk0oafbfq.css';
import '../../css/p/pwwem3bpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="fpapavbux"/><path class="vk0oafbfq"/><path class="pwwem3bpf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bubble-twotone"} {...others} />);
}

export default Component;
