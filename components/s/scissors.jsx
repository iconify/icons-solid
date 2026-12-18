import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlbeb5b0i.css';
import '../../css/p/pfpsskb4t.css';
import '../../css/q/q2s2lqiry.css';
import '../../css/e/eyl3xxblr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dlbeb5b0i"/><path class="pfpsskb4t"/><path class="q2s2lqiry"/><path class="eyl3xxblr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scissors"} {...others} />);
}

export default Component;
