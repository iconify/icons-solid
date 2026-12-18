import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/izc5ejwqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="izc5ejwqy"/><line x1="3" x2="9" y1="5.5" y2="5.5"/><line x1="4.5" x2="10" y1="9" y2="9"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smog"} {...others} />);
}

export default Component;
