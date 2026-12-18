import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3wyelc1h.css';
import '../../css/n/nnv5q4bte.css';
import '../../css/c/c9gv-pvqs.css';
import '../../css/g/g4tnmub-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x3wyelc1h"/><circle class="nnv5q4bte"/><circle class="c9gv-pvqs"/><circle class="g4tnmub-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ternary"} {...others} />);
}

export default Component;
