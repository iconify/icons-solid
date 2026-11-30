import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/geu8e_c9z.css';
import '../../css/m/mok4xybpm.css';
import '../../css/g/gdu42ackr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="geu8e_c9z"/><path class="mok4xybpm"/><path class="geu8e_c9z"/><path class="gdu42ackr"/><path class="mok4xybpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:insert-column-duotone"} {...others} />);
}

export default Component;
