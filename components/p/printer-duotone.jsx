import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/afl16m7ed.css';
import '../../css/u/u6tiscq0f.css';
import '../../css/z/zrrrkac1p.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="afl16m7ed"/><path class="u6tiscq0f"/><path class="zrrrkac1p"/><path class="ny1ap76hj"/><path class="u6tiscq0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:printer-duotone"} {...others} />);
}

export default Component;
