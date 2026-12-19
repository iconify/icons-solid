import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';
import '../../css/a/aad9zxbur.css';
import '../../css/j/jx2saif0h.css';
import '../../css/p/pl_jqpbrl.css';
import '../../css/w/wyu5t6bms.css';
import '../../css/i/iauj7oj8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lblxk3kne"/><path class="vg9otabsr"/><path class="aad9zxbur"/><path class="jx2saif0h"/><path class="pl_jqpbrl"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-time-broken"} {...others} />);
}

export default Component;
