import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/v/vo6k9jbwx.css';
import '../../css/f/fjqadobko.css';
import '../../css/l/lvqa-nbdp.css';
import '../../css/b/bovdfc-dh.css';
import '../../css/o/os1y_0bdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="vo6k9jbwx"/><path class="fjqadobko"/><path class="lvqa-nbdp"/><path class="bovdfc-dh"/><path class="os1y_0bdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-2-broken"} {...others} />);
}

export default Component;
