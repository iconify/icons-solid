import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/k/krqznendx.css';
import '../../css/y/yxct1-b9z.css';
import '../../css/m/mq43vxqho.css';
import '../../css/g/gww9uib_b.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="krqznendx"/><path class="yxct1-b9z"/><path class="mq43vxqho"/><path class="gww9uib_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pa-4x3"} {...others} />);
}

export default Component;
