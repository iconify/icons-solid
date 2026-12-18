import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/i6l1k9bux.css';
import '../../css/v/v1o7pvi8a.css';
import '../../css/q/qtrschbsc.css';
import '../../css/u/uk8uwjbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="i6l1k9bux"/><path class="v1o7pvi8a"/><path class="qtrschbsc"/><path class="uk8uwjbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:earbuds"} {...others} />);
}

export default Component;
