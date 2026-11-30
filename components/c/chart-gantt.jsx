import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/z/zvq81lbtd.css';
import '../../css/l/l8b1wbbsr.css';
import '../../css/o/orvr3vbfs.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="zvq81lbtd"/><path class="l8b1wbbsr"/><path class="orvr3vbfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:chart-gantt"} {...others} />);
}

export default Component;
