import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l-yezxxsj.css';
import '../../css/d/dtfbu57zw.css';
import '../../css/c/cumkfnawd.css';
import '../../css/m/m7rbgbwvq.css';
import '../../css/j/jr5jsbgyw.css';
import '../../css/s/s_7o2s3ul.css';
import '../../css/w/w6d7dy5kp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l-yezxxsj"/><path class="dtfbu57zw"/><path class="cumkfnawd wm-k"/><path class="m7rbgbwvq wm-a"/><path class="jr5jsbgyw"/><path class="s_7o2s3ul"/><path class="w6d7dy5kp wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:burger"} {...others} />);
}

export default Component;
