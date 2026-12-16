import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/ha5f56b_j.css';
import '../../css/v/vxc7txxst.css';
import '../../css/y/ym8unzy5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="ha5f56b_j"/><path class="vxc7txxst wm-a"/><path class="wm-s ym8unzy5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trash-x-solid"} {...others} />);
}

export default Component;
