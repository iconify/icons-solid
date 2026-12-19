import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t8cxkfbkx.css';
import '../../css/u/u4q1k-bor.css';
import '../../css/h/heq0q4a3l.css';
import '../../css/w/wzmre3tqm.css';
import '../../css/l/l1wuspkcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="t8cxkfbkx"/><path class="u4q1k-bor"/><path class="heq0q4a3l"/><path class="wzmre3tqm"/><path class="l1wuspkcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-edit-broken"} {...others} />);
}

export default Component;
