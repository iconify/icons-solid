import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-4hc0bww.css';
import '../../css/i/ii8-3abvi.css';
import '../../css/u/ujkabkbln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k-4hc0bww"/><path class="ii8-3abvi"/><path class="ujkabkbln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-question-broken"} {...others} />);
}

export default Component;
