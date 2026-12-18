import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/ved4uib3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ved4uib3a"/><line x1="20.5" x2="3.5" y1="3.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:phone-off"} {...others} />);
}

export default Component;
