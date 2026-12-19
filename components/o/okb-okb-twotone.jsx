import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dvc68m7jv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/yorv48b2i.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/f/f1_lfcc3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dvc68m7jv"/><g class="n52mgrb1s"><path class="yorv48b2i"/><path class="q1gvnkeuc"/></g><path class="f1_lfcc3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:okb-okb-twotone"} {...others} />);
}

export default Component;
