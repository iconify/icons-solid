import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nq_rydc0f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/akj5uya5i.css';
import '../../css/u/u8q6ddxze.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nq_rydc0f secondary"/><g class="dt0cm9dhy primary"><path class="akj5uya5i"/><path class="u8q6ddxze"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:microsoft-edge-duo"} {...others} />);
}

export default Component;
