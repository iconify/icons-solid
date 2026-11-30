import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zgago0byv.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ng8n6ybcr.css';
import '../../css/y/ygbs7gbiy.css';
import '../../css/o/o4s0i-bov.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary zgago0byv"/><g class="dt0cm9dhy primary"><path class="ng8n6ybcr"/><path class="ygbs7gbiy"/><path class="o4s0i-bov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:history-pause-duo"} {...others} />);
}

export default Component;
