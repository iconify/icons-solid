import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxbf8bcul.css';
import '../../css/c/c38mr9b_i.css';
import '../../css/p/p53iqzt3x.css';
import '../../css/e/erl66-z4k.css';
import '../../css/n/nyr8osnsm.css';
import '../../css/u/ulbqidbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yxbf8bcul"/><path class="c38mr9b_i"/><path class="p53iqzt3x"/><path class="erl66-z4k"/><path class="nyr8osnsm"/><path class="ulbqidbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-column-increasing-duotone"} {...others} />);
}

export default Component;
