import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfyjdg7nq.css';
import '../../css/f/fjjtnn60r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sfyjdg7nq"/><line x1="4.75" x2="10.25" y1="14.5" y2="14.5"/><path class="fjjtnn60r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:read-aloud"} {...others} />);
}

export default Component;
