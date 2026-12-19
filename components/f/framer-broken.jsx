import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sf6em1_ga.css';
import '../../css/a/ae7bngwuc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="sf6em1_ga"/><path class="ae7bngwuc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:framer-broken"} {...others} />);
}

export default Component;
