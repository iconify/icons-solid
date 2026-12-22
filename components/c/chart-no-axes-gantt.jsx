import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e2axebf_v.css';
import '../../css/v/v9u-s_bzi.css';
import '../../css/n/nmy9h4b3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e2axebf_v"/><path class="v9u-s_bzi"/><path class="nmy9h4b3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-no-axes-gantt"} {...others} />);
}

export default Component;
