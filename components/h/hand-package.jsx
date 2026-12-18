import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jjvphf-6q.css';
import '../../css/c/c-okebcev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jjvphf-6q"/><path class="c-okebcev"/><line x1="3" x2="3" y1="13" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-package"} {...others} />);
}

export default Component;
