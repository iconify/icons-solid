import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lczggfbqd.css';
import '../../css/s/s16qoib6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="lczggfbqd"/><path class="s16qoib6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:apple-twotone"} {...others} />);
}

export default Component;
