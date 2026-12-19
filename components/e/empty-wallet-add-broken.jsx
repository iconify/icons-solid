import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';
import '../../css/w/wuo6q7yls.css';
import '../../css/w/wyu5t6bms.css';
import '../../css/i/iauj7oj8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lblxk3kne"/><path class="vg9otabsr"/><path class="eu5ux_b6h"/><path class="t330cabtp"/><path class="yqh890bbn"/><path class="wuo6q7yls"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-add-broken"} {...others} />);
}

export default Component;
