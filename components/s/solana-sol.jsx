import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/y/yhid42bpg.css';
import '../../css/z/zixcgldxh.css';
import '../../css/p/pi9f3cyod.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="yhid42bpg"/><path class="zixcgldxh"/><path class="pi9f3cyod"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:solana-sol"} {...others} />);
}

export default Component;
