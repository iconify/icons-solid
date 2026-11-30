import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kou2_rt0u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vm7_ilbsa.css';
import '../../css/g/g7n8lw4fg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kou2_rt0u secondary"/><g class="dt0cm9dhy primary"><path class="vm7_ilbsa"/><path class="g7n8lw4fg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:line-start-diamond-duo"} {...others} />);
}

export default Component;
