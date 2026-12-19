import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1vuzvvzl.css';
import '../../css/e/e-v0pzb3q.css';
import '../../css/j/j4atpcusb.css';
import '../../css/q/qav0zfb7l.css';
import '../../css/a/au356acpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t1vuzvvzl"/><path class="e-v0pzb3q"/><path class="j4atpcusb"/><path class="qav0zfb7l"/><path class="au356acpk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trash"} {...others} />);
}

export default Component;
