import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eh_j4l7mw.css';
import '../../css/k/kw7b0nbyj.css';
import '../../css/q/q4n91ccvj.css';
import '../../css/m/m71zi0bkf.css';
import '../../css/z/zpr9tqogp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eh_j4l7mw"/><path class="kw7b0nbyj wm-a"/><path class="q4n91ccvj"/><path class="m71zi0bkf wm-a"/><path class="zpr9tqogp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dragon-head"} {...others} />);
}

export default Component;
