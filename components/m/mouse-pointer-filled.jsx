import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dnzrprbvg.css';
import '../../css/q/qyxbndbbh.css';
import '../../css/k/ksfyq8b5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dnzrprbvg"/><path class="qyxbndbbh"/><path class="ksfyq8b5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-pointer-filled"} {...others} />);
}

export default Component;
