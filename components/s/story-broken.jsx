import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp2p77beq.css';
import '../../css/p/p7iefbcxc.css';
import '../../css/w/wxh38zn-m.css';
import '../../css/x/xhprbss8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lp2p77beq"/><path class="p7iefbcxc"/><path class="wxh38zn-m"/><path class="xhprbss8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:story-broken"} {...others} />);
}

export default Component;
