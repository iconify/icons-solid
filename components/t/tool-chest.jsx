import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idednqb6t.css';
import '../../css/i/icw-7fb0t.css';
import '../../css/f/f5cxgmh2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idednqb6t"/><circle class="icw-7fb0t"/><circle class="f5cxgmh2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tool-chest"} {...others} />);
}

export default Component;
