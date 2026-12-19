import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3xtuk_0z.css';
import '../../css/y/yi0efibua.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/g/g-gj-gd3j.css';
import '../../css/w/wrxc8obkn.css';
import '../../css/l/le04-i3_o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l3xtuk_0z"><path class="yi0efibua"/><path class="qxdvywbwu"/><path class="g-gj-gd3j"/><path class="wrxc8obkn"/><path class="le04-i3_o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb"} {...others} />);
}

export default Component;
