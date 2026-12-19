import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o696iug5m.css';
import '../../css/b/bmdyf1b7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="o696iug5m"/><path class="bmdyf1b7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messenger"} {...others} />);
}

export default Component;
