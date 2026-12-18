import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgs63sbkq.css';
import '../../css/y/ytopibb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jgs63sbkq"/><circle class="ytopibb5c"/><line x1="8.75" x2="10.25" y1="5" y2="9.25"/><line x1="15.25" x2="13.75" y1="5" y2="9.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oyster"} {...others} />);
}

export default Component;
