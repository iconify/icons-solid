import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt3tde5sh.css';
import '../../css/l/l8__r9yza.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mt3tde5sh"/><path class="l8__r9yza"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/><path class="t-007b-3c"/><path class="nuft6k_mb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-search-broken"} {...others} />);
}

export default Component;
