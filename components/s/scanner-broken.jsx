import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hhsi9wbfa.css';
import '../../css/g/gkqkqebvy.css';
import '../../css/r/rtehg9b0m.css';
import '../../css/f/fcz3-wtnx.css';
import '../../css/n/n58n34s3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hhsi9wbfa"/><path class="gkqkqebvy"/><path class="rtehg9b0m"/><path class="fcz3-wtnx"/><path class="n58n34s3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanner-broken"} {...others} />);
}

export default Component;
