import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdldg5b7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rdldg5b7l"/><line x1="7.75" x2="16.25" y1="10.25" y2="10.25"/><line x1="12" x2="12" y1="10.25" y2="18"/><line x1="12" x2="12" y1="3.5" y2="6.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:knight-helmet"} {...others} />);
}

export default Component;
