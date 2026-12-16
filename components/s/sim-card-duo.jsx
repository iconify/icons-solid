import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cvws_57az.css';
import '../../css/g/g8wkq_xkw.css';
import '../../css/o/o12-1imzx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cvws_57az"/><path class="g8wkq_xkw wm-a"/><path class="o12-1imzx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sim-card-duo"} {...others} />);
}

export default Component;
