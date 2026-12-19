import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xa1op-4mn.css';
import '../../css/m/mtc-yljgr.css';
import '../../css/x/xf9isfb7k.css';
import '../../css/g/g-0tpo9rk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xa1op-4mn"/><path class="mtc-yljgr"/><path class="xf9isfb7k"/><path class="g-0tpo9rk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-discount-broken"} {...others} />);
}

export default Component;
