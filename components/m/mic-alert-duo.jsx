import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/miyrvxj4j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nohj16a3a.css';
import '../../css/a/a405532rf.css';
import '../../css/n/nn230ibdh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="miyrvxj4j secondary"/><g class="dt0cm9dhy primary"><path class="nohj16a3a"/><path class="a405532rf"/><path class="nn230ibdh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mic-alert-duo"} {...others} />);
}

export default Component;
