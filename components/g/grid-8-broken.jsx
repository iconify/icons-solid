import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9wh8qbzz.css';
import '../../css/y/yirxaabex.css';
import '../../css/j/jjf6a7qzp.css';
import '../../css/q/qwen0ubmv.css';
import '../../css/f/f5rs62l2s.css';
import '../../css/i/ihwvx26gw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9wh8qbzz"/><path class="yirxaabex"/><path class="jjf6a7qzp"/><path class="qwen0ubmv"/><path class="f5rs62l2s"/><path class="ihwvx26gw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-8-broken"} {...others} />);
}

export default Component;
