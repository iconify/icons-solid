import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gourn36wf.css';
import '../../css/q/qngq0ab4a.css';
import '../../css/x/x2fl_2yag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gourn36wf"/><path class="qngq0ab4a"/><path class="x2fl_2yag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:doorbell"} {...others} />);
}

export default Component;
