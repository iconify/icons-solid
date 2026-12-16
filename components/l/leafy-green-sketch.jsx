import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qp837lmuw.css';
import '../../css/j/j88-apb4o.css';
import '../../css/a/awx0r9bhj.css';
import '../../css/u/uer3pobcq.css';
import '../../css/i/i6k8hv_9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qp837lmuw"/><path class="j88-apb4o wm-k"/><path class="awx0r9bhj wm-a"/><path class="uer3pobcq wm-k"/><path class="i6k8hv_9c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:leafy-green-sketch"} {...others} />);
}

export default Component;
