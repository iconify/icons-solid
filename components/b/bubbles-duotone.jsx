import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/exm_9p2nq.css';
import '../../css/w/wik5wxbvy.css';
import '../../css/u/uwvb9ac4j.css';
import '../../css/e/em57_pb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="exm_9p2nq"/><path class="wik5wxbvy"/><path class="uwvb9ac4j"/><path class="em57_pb1b"/><path class="exm_9p2nq"/><path class="wik5wxbvy"/><path class="uwvb9ac4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bubbles-duotone"} {...others} />);
}

export default Component;
