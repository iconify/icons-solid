import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/obuwi95be.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="obuwi95be"/><path class="obuwi95be"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flyway-logo-duotone"} {...others} />);
}

export default Component;
