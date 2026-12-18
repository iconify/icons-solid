import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud5ufibhj.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/z3x8o5bik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ud5ufibhj"/><circle class="zgau9oblh"/><path class="z3x8o5bik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:break-time"} {...others} />);
}

export default Component;
