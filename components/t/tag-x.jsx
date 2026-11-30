import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbb2tvp0r.css';
import '../../css/e/e4h2lfjsm.css';
import '../../css/s/s9bn8gpwl.css';
import '../../css/x/xc65j5c7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rbb2tvp0r"/><path class="e4h2lfjsm"/><path class="s9bn8gpwl"/><path class="xc65j5c7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tag-x"} {...others} />);
}

export default Component;
