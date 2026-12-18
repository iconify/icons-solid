import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w141n0bhn.css';
import '../../css/j/jdvjshbjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w141n0bhn"/><rect class="jdvjshbjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dental-braces"} {...others} />);
}

export default Component;
