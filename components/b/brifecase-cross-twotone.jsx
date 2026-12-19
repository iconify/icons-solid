import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hxgb13bum.css';
import '../../css/d/dpq17t4cc.css';
import '../../css/r/ra7y17erk.css';
import '../../css/v/v3dj8ub6j.css';
import '../../css/q/qz1tlxbum.css';
import '../../css/e/eojg2sb0b.css';
import '../../css/a/alrx3_9qt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="hxgb13bum"/><path class="dpq17t4cc"/></g><path class="ra7y17erk"/><path class="v3dj8ub6j"/><g class="n52mgrb1s"><path class="qz1tlxbum"/><path class="eojg2sb0b"/><path class="alrx3_9qt"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-cross-twotone"} {...others} />);
}

export default Component;
