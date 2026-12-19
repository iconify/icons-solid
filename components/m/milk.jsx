import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1trvukqi.css';
import '../../css/k/kqd848bwy.css';
import '../../css/s/smcyxbd0b.css';
import '../../css/w/wfdgkd47c.css';
import '../../css/n/n8jtimoub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f1trvukqi"/><path class="kqd848bwy"/><path class="smcyxbd0b"/><path class="wfdgkd47c"/><path class="n8jtimoub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:milk"} {...others} />);
}

export default Component;
