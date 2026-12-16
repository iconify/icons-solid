import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sswueyb5k.css';
import '../../css/c/cdrcv7lqq.css';
import '../../css/u/urkzbi5ei.css';
import '../../css/s/sgjte58mq.css';
import '../../css/s/shgndnbvs.css';
import '../../css/u/utgu_6gkr.css';
import '../../css/w/wkbxj7bff.css';
import '../../css/j/j-9ic4mre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sswueyb5k"/><path class="cdrcv7lqq"/><path class="urkzbi5ei wm-shine"/><path class="sgjte58mq wm-k"/><path class="shgndnbvs wm-a"/><path class="utgu_6gkr"/><path class="wkbxj7bff"/><path class="j-9ic4mre wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:baby"} {...others} />);
}

export default Component;
