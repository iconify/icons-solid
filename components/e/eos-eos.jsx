import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/iu3ouz8ll.css';
import '../../css/s/s3wkpebnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="iu3ouz8ll"/><path class="s3wkpebnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eos-eos"} {...others} />);
}

export default Component;
