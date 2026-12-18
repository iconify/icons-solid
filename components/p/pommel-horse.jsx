import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrkscjb3r.css';
import '../../css/z/zkiohbbxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mrkscjb3r"/><path class="zkiohbbxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pommel-horse"} {...others} />);
}

export default Component;
