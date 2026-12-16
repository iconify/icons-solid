import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xlsiqkg4y.css';
import '../../css/x/x77ejaccd.css';
import '../../css/c/cvu5m3bqy.css';
import '../../css/u/u9i3ckbsu.css';
import '../../css/j/jrqn2yovn.css';
import '../../css/z/zs02qubby.css';
import '../../css/a/ahmx_7vbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow xlsiqkg4y"/><path class="x77ejaccd"/><path class="cvu5m3bqy"/><path class="u9i3ckbsu"/><path class="jrqn2yovn wm-shine"/><path class="zs02qubby"/><path class="ahmx_7vbs wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ant"} {...others} />);
}

export default Component;
