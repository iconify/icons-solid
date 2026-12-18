import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sceje0bcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sceje0bcj"/><line x1="8.5" x2="15.5" y1="8" y2="8"/><line x1="8.5" x2="15.5" y1="11.5" y2="11.5"/><line x1="8.5" x2="12.5" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:receipt"} {...others} />);
}

export default Component;
