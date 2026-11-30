import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/erl66-z4k.css';
import '../../css/n/nyr8osnsm.css';
import '../../css/u/ulbqidbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="erl66-z4k"/><path class="nyr8osnsm"/><path class="ulbqidbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-column-increasing"} {...others} />);
}

export default Component;
