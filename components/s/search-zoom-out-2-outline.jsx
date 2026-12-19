import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgmvxl2bo.css';
import '../../css/p/ps-6egowf.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xgmvxl2bo"/><path class="ps-6egowf"/><path class="pu_mqvbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-out-2-outline"} {...others} />);
}

export default Component;
