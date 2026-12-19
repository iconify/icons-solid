import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qul6vqf9j.css';
import '../../css/h/ht_6e3b4c.css';
import '../../css/s/s2a819ijq.css';
import '../../css/h/hhqf4-b-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qul6vqf9j"/><path class="ht_6e3b4c"/><path class="s2a819ijq"/><path class="hhqf4-b-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-edit-outline"} {...others} />);
}

export default Component;
