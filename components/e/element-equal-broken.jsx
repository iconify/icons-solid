import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/w/wbmev4rws.css';
import '../../css/c/cofqi8b4z.css';
import '../../css/d/dj_4rou9j.css';
import '../../css/x/xef8ws-5m.css';
import '../../css/h/hzlenybtg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="wbmev4rws"/><path class="cofqi8b4z"/><path class="dj_4rou9j"/><path class="xef8ws-5m"/><path class="hzlenybtg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-equal-broken"} {...others} />);
}

export default Component;
