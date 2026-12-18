import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zu602qb5n.css';
import '../../css/q/qm7gfnbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zu602qb5n"/><line x1="3.5" x2="20.5" y1="8.5" y2="8.5"/><path class="qm7gfnbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:diaper"} {...others} />);
}

export default Component;
