import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t6pbegb1n.css';
import '../../css/i/i1uew6b0p.css';
import '../../css/h/heyksv45q.css';
import '../../css/r/rdzqzfl2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t6pbegb1n"/><path class="i1uew6b0p"/><path class="heyksv45q"/><path class="rdzqzfl2t"/><path class="i1uew6b0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-left-duotone"} {...others} />);
}

export default Component;
