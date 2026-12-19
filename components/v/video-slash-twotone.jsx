import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hm1qh6jgi.css';
import '../../css/j/j84mecioq.css';
import '../../css/h/h_l6jyq1p.css';
import '../../css/w/w2r9wbbsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hm1qh6jgi"/><path class="j84mecioq"/><path class="h_l6jyq1p"/><path class="w2r9wbbsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-slash-twotone"} {...others} />);
}

export default Component;
