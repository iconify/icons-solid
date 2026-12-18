import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq5nl5gjo.css';
import '../../css/w/w4gi7jnve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gq5nl5gjo"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><line x1="10" x2="7.5" y1="4" y2="9.5"/><line x1="16" x2="13.5" y1="4" y2="9.5"/><path class="w4gi7jnve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:movie-trailer"} {...others} />);
}

export default Component;
