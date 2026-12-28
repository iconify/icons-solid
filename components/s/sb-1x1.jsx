import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p3eth0btq.css';
import '../../css/y/y4ffetbop.css';
import '../../css/q/qlpl22l7w.css';
import '../../css/q/qjp81zb8c.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="p3eth0btq"/><path class="y4ffetbop"/><path class="qlpl22l7w"/><path class="qjp81zb8c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sb-1x1"} {...others} />);
}

export default Component;
