import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oow5rsbzu.css';
import '../../css/j/jb30jnbsl.css';
import '../../css/g/garfggb5n.css';
import '../../css/a/aj-oybvfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="oow5rsbzu wm-k"/><path class="jb30jnbsl"/><path class="garfggb5n"/><path class="aj-oybvfp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:server-crash"} {...others} />);
}

export default Component;
