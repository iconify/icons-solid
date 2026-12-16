import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pvpbx5bqo.css';
import '../../css/k/k1rb5zr0v.css';
import '../../css/j/jj4lrr3or.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="pvpbx5bqo"/><path class="k1rb5zr0v"/><path class="jj4lrr3or"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:square-play"} {...others} />);
}

export default Component;
