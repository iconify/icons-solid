import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veo1v8pof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="veo1v8pof"/><path class="veo1v8pof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:d3-logo-duotone"} {...others} />);
}

export default Component;
