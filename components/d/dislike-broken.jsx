import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w4swecqke.css';
import '../../css/l/l82lltb4z.css';
import '../../css/y/yfjgh6siq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w4swecqke"/><path class="l82lltb4z"/><path class="yfjgh6siq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dislike-broken"} {...others} />);
}

export default Component;
