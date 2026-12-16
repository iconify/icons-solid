import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o4vyebbir.css';
import '../../css/n/nq-7ihbfq.css';
import '../../css/x/xg3cg5uxk.css';
import '../../css/k/k542d05uq.css';
import '../../css/i/ivxmgpbiw.css';
import '../../css/q/qnaja0b-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="o4vyebbir"/><path class="nq-7ihbfq wm-a"/><path class="wm-s xg3cg5uxk"/><path class="k542d05uq wm-k"/><path class="ivxmgpbiw wm-a"/><path class="qnaja0b-j wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-check-sketch"} {...others} />);
}

export default Component;
