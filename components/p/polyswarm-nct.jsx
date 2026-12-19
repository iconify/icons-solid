import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dzm35u03a.css';
import '../../css/i/id0xiebyv.css';
import '../../css/a/aj3d9774k.css';
import '../../css/t/tng6p6b2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dzm35u03a"/><path class="id0xiebyv"/><path class="aj3d9774k"/><path class="tng6p6b2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polyswarm-nct"} {...others} />);
}

export default Component;
