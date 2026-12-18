import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pp1jh9bup.css';
import '../../css/x/x2ao_gwjw.css';
import '../../css/d/d8uyrg-qy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pp1jh9bup"/><rect class="x2ao_gwjw"/><path class="d8uyrg-qy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:picture-frame"} {...others} />);
}

export default Component;
