import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zv0rk9bcn.css';
import '../../css/q/qcwauib5h.css';
import '../../css/m/mparuzbuq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm-k zv0rk9bcn"/><path class="qcwauib5h wm-k"/><path class="mparuzbuq wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tram-front-duo"} {...others} />);
}

export default Component;
