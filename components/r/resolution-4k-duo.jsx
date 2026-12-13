import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n0d-qlryu.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_280xbgm.css';
import '../../css/q/qyspzuobh.css';
import '../../css/w/wnadpccht.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n0d-qlryu secondary"/><g class="dt0cm9dhy primary"><path class="k_280xbgm"/><path class="qyspzuobh"/><path class="wnadpccht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:resolution-4k-duo"} {...others} />);
}

export default Component;
