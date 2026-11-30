import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d46a-1tlf.css';
import '../../css/n/necyhjw-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d46a-1tlf"/><path class="necyhjw-d"/><path class="d46a-1tlf"/><path class="necyhjw-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:earbuds-duotone"} {...others} />);
}

export default Component;
