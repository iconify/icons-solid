import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/glq-1qbjg.css';
import '../../css/q/qkxrek4rq.css';
import '../../css/h/hns__zbjf.css';
import '../../css/j/j30qw3b6q.css';
import '../../css/y/yu07_8bfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="glq-1qbjg"/><path class="qkxrek4rq wm-shine"/><path class="hns__zbjf wm-k"/><path class="j30qw3b6q wm-a"/><path class="wm-s yu07_8bfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:alarm-clock-plus"} {...others} />);
}

export default Component;
