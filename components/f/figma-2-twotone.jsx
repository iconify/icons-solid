import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/t1-7jvbwl.css';
import '../../css/t/t6vvcyzps.css';
import '../../css/e/emqgh6b4y.css';
import '../../css/c/ccbk9uvcn.css';
import '../../css/t/t328g-bwk.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="n52mgrb1s"><path class="t1-7jvbwl"/><path class="t6vvcyzps"/><path class="emqgh6b4y"/><path class="ccbk9uvcn"/><path class="t328g-bwk"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-2-twotone"} {...others} />);
}

export default Component;
