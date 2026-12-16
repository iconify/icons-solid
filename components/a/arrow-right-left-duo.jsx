import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l6igl7bat.css';
import '../../css/k/kk7w_pb4p.css';
import '../../css/r/r1cc7gbse.css';
import '../../css/w/w869tzl5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l6igl7bat"/><path class="kk7w_pb4p wm-a"/><path class="r1cc7gbse"/><path class="w869tzl5h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-right-left-duo"} {...others} />);
}

export default Component;
