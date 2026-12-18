import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-59z6o_h.css';
import '../../css/c/cietdac1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="n-59z6o_h"/><line x1="3" x2="3" y1="7" y2="17"/><line x1="21" x2="21" y1="7" y2="17"/><path class="cietdac1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slideshow"} {...others} />);
}

export default Component;
