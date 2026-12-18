import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e7mxn6b3m.css';
import '../../css/d/de3831x-m.css';
import '../../css/l/l455612mj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e7mxn6b3m"/><rect class="de3831x-m"/><circle class="l455612mj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sd-card-reader"} {...others} />);
}

export default Component;
