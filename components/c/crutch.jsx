import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ag5vx43gt.css';
import '../../css/k/kagmyrbpe.css';
import '../../css/q/q_xww8b1m.css';
import '../../css/s/sg1xoz30q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ag5vx43gt wm-k"/><path class="kagmyrbpe wm-a"/><path class="q_xww8b1m wm-k"/><path class="sg1xoz30q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:crutch"} {...others} />);
}

export default Component;
