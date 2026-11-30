import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/udjlv6j6k.css';
import '../../css/a/azj37obeu.css';
import '../../css/a/a9y-o92yv.css';
import '../../css/t/tx4x8nmws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="udjlv6j6k"/><path class="azj37obeu"/><path class="udjlv6j6k"/><path class="a9y-o92yv"/><path class="tx4x8nmws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-radar-duotone"} {...others} />);
}

export default Component;
