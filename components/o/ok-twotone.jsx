import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/k-s4jrdlq.css';
import '../../css/z/zgwec8bct.css';
import '../../css/g/gen9k4bck.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="n52mgrb1s"><path class="k-s4jrdlq"/><path class="zgwec8bct"/><path class="gen9k4bck"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ok-twotone"} {...others} />);
}

export default Component;
