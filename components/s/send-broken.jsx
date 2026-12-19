import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/beoqyxbyd.css';
import '../../css/j/jcxptfbwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="beoqyxbyd"/><path class="jcxptfbwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-broken"} {...others} />);
}

export default Component;
