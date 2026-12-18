import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z5hej4bfb.css';
import '../../css/c/c0ep9bc6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z5hej4bfb"/><rect class="c0ep9bc6s"/><line x1="9.5" x2="14.5" y1="17.25" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:printer"} {...others} />);
}

export default Component;
