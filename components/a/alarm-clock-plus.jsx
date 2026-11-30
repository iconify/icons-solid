import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bzve9wkrb.css';
import '../../css/o/ovsg-obdz.css';
import '../../css/q/qn6np9bhg.css';
import '../../css/w/wp9whxxzc.css';
import '../../css/r/raw2ertgc.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bzve9wkrb"/><path class="ovsg-obdz"/><path class="qn6np9bhg"/><path class="wp9whxxzc"/><path class="raw2ertgc"/><path class="yr5z-vu-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:alarm-clock-plus"} {...others} />);
}

export default Component;
