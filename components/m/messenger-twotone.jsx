import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/etdum4b0n.css';
import '../../css/u/u7c4du40q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="etdum4b0n"/><path class="u7c4du40q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messenger-twotone"} {...others} />);
}

export default Component;
