import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwrmdlcop.css';
import '../../css/i/imw62d2tn.css';
import '../../css/f/fc_rchsyr.css';
import '../../css/t/tb16z0bcp.css';
import '../../css/q/ql9pq62_b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nwrmdlcop"/><path class="imw62d2tn"/><path class="fc_rchsyr"/><path class="tb16z0bcp"/><path class="ql9pq62_b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-broken"} {...others} />);
}

export default Component;
