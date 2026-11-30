import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/w/wqfx3ybur.css';
import '../../css/c/c1_g3ojiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="g9c4ykb9u"/><path class="wqfx3ybur"/><path class="c1_g3ojiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-right-exit-duotone"} {...others} />);
}

export default Component;
