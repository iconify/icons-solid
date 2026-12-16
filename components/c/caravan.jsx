import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ct-9m0bhu.css';
import '../../css/v/vq9fs4bdm.css';
import '../../css/c/cb8wb1bfk.css';
import '../../css/o/o-4g__bjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ct-9m0bhu wm-k"/><rect class="vq9fs4bdm wm-k"/><path class="cb8wb1bfk wm-k"/><path class="o-4g__bjy wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:caravan"} {...others} />);
}

export default Component;
