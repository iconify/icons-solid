import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pizvazb9t.css';
import '../../css/q/q4jmy2vlb.css';
import '../../css/s/so5j9cxlo.css';
import '../../css/i/ibcbmdb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pizvazb9t"/><path class="q4jmy2vlb"/><path class="so5j9cxlo"/><path class="ibcbmdb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-programming-twotone"} {...others} />);
}

export default Component;
