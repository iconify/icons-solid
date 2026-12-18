import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/utt3jy46c.css';
import '../../css/g/gsq8_vy5g.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/z3x8o5bik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="utt3jy46c"/><line x1="2.75" x2="16.75" y1="14.25" y2="14.25"/><path class="gsq8_vy5g"/><circle class="zgau9oblh"/><path class="z3x8o5bik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:time-zone"} {...others} />);
}

export default Component;
