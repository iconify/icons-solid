import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a08dc5bdr.css';
import '../../css/b/b5061ccii.css';
import '../../css/m/m4w18t1tv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="a08dc5bdr"/><path class="b5061ccii"/><line x1="19.25" x2="19.25" y1="4.5" y2="13"/><circle class="m4w18t1tv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:suspicious-activity"} {...others} />);
}

export default Component;
