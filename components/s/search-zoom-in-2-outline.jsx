import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g6cd-1bvt.css';
import '../../css/t/t9wlfc_sf.css';
import '../../css/p/ps-6egowf.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g6cd-1bvt"/><path class="t9wlfc_sf"/><path class="ps-6egowf"/><path class="pu_mqvbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-2-outline"} {...others} />);
}

export default Component;
