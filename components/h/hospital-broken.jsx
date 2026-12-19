import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/v6praboqa.css';
import '../../css/y/yw2wdncae.css';
import '../../css/x/xgchl40vm.css';
import '../../css/u/uwlk-_bxl.css';
import '../../css/p/pgapx0bfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="v6praboqa"/><path class="yw2wdncae"/><path class="xgchl40vm"/><path class="uwlk-_bxl"/><path class="pgapx0bfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hospital-broken"} {...others} />);
}

export default Component;
