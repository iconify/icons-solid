import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2bnw0-re.css';
import '../../css/a/apgfoev5k.css';
import '../../css/q/q6rqknbvc.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q2bnw0-re"/><path class="apgfoev5k"/><path class="q6rqknbvc"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-search-broken"} {...others} />);
}

export default Component;
