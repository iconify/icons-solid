import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sy8xbsbbf.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/r/rh733pbli.css';
import '../../css/r/r3jcgfv6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="sy8xbsbbf"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><g class="n52mgrb1s"><path class="rh733pbli"/><path class="r3jcgfv6t"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-cross-twotone"} {...others} />);
}

export default Component;
