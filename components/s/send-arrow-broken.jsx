import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ng008uc-h.css';
import '../../css/i/i4em3z_0z.css';
import '../../css/w/wszf1wbsf.css';
import '../../css/i/imfoshban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ng008uc-h"/><path class="i4em3z_0z"/><path class="wszf1wbsf"/><path class="imfoshban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-arrow-broken"} {...others} />);
}

export default Component;
