import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5pr34a3p.css';
import '../../css/t/t2htcgdmz.css';
import '../../css/j/j84mecioq.css';
import '../../css/h/h_l6jyq1p.css';
import '../../css/w/w2r9wbbsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t5pr34a3p"/><path class="t2htcgdmz"/><path class="j84mecioq"/><path class="h_l6jyq1p"/><path class="w2r9wbbsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-slash-broken"} {...others} />);
}

export default Component;
