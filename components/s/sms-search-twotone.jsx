import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jihhskubo.css';
import '../../css/j/juojrmb8d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jihhskubo"/><path class="juojrmb8d"/><g class="n52mgrb1s"><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-search-twotone"} {...others} />);
}

export default Component;
