import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/l/lpvh2abfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="issidgbdg"/><line x1="8.75" x2="10.75" y1="6" y2="6"/><line x1="13.25" x2="15.25" y1="6" y2="6"/><path class="lpvh2abfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vertical-video"} {...others} />);
}

export default Component;
