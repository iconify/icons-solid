import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tp370bcfz.css';
import '../../css/m/m6nkjhiin.css';
import '../../css/p/p3sbm7fxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tp370bcfz"/><path class="m6nkjhiin"/><path class="tp370bcfz"/><path class="p3sbm7fxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-keyhole-duotone"} {...others} />);
}

export default Component;
