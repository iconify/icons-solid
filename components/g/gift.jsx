import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jm7stibzk.css';
import '../../css/q/ql5fimzoc.css';
import '../../css/g/gti-dcb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jm7stibzk"/><path class="ql5fimzoc"/><line x1="12" x2="12" y1="7.5" y2="20.5"/><path class="gti-dcb3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gift"} {...others} />);
}

export default Component;
