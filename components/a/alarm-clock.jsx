import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/glq-1qbjg.css';
import '../../css/q/qkxrek4rq.css';
import '../../css/h/hns__zbjf.css';
import '../../css/n/nstliswyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="glq-1qbjg"/><path class="qkxrek4rq wm-shine"/><path class="hns__zbjf wm-k"/><path class="nstliswyl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:alarm-clock"} {...others} />);
}

export default Component;
