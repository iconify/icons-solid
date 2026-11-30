import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ueukte7_g.css';
import '../../css/f/ftlzcs6gu.css';
import '../../css/q/qswgoe75v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ueukte7_g"/><path class="ueukte7_g"/><path class="ftlzcs6gu"/><path class="qswgoe75v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:box-duotone"} {...others} />);
}

export default Component;
