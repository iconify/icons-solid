import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cjncd_bhd.css';
import '../../css/e/ejoht9bri.css';
import '../../css/k/ko4xwi4sr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cjncd_bhd"/><path class="ejoht9bri"/><path class="ko4xwi4sr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-open-broken"} {...others} />);
}

export default Component;
