import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s5h_40b4j.css';
import '../../css/q/qfm8r9bbj.css';
import '../../css/q/qd-8opbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s5h_40b4j"/><path class="qfm8r9bbj"/><path class="qd-8opbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:towel-rack"} {...others} />);
}

export default Component;
