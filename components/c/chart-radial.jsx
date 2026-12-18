import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l20m4hbyj.css';
import '../../css/k/kumcypbaw.css';
import '../../css/c/c8fgk5bsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l20m4hbyj"/><path class="kumcypbaw"/><path class="c8fgk5bsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-radial"} {...others} />);
}

export default Component;
