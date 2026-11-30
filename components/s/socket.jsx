import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/w/wkea8-brg.css';
import '../../css/m/mypg8qy1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="wkea8-brg"/><path class="mypg8qy1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:socket"} {...others} />);
}

export default Component;
