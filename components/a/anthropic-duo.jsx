import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p90pa-l-f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4gobb86i.css';
import '../../css/q/qbeah7bvh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p90pa-l-f secondary"/><g class="dt0cm9dhy primary"><path class="t4gobb86i"/><path class="qbeah7bvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:anthropic-duo"} {...others} />);
}

export default Component;
