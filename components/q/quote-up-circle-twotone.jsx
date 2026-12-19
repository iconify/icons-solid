import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ywtnn6j6v.css';
import '../../css/u/u7funzg8e.css';
import '../../css/f/fpc7r3bwy.css';
import '../../css/e/e85mrvb0l.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ywtnn6j6v"/><path class="u7funzg8e"/><path class="fpc7r3bwy"/><path class="e85mrvb0l"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-circle-twotone"} {...others} />);
}

export default Component;
