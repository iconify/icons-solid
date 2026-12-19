import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/zn80ro9fe.css';
import '../../css/u/uzr754brr.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/l/l2qpixbiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="zn80ro9fe"/><path class="uzr754brr"/></g><path class="d1-63ob8i"/><path class="l2qpixbiq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-close-twotone"} {...others} />);
}

export default Component;
