import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcj45eiiy.css';
import '../../css/v/vmb_8pboo.css';
import '../../css/b/b6iy9ccgj.css';
import '../../css/u/uiosvqbkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jcj45eiiy"/><rect class="vmb_8pboo"/><rect class="b6iy9ccgj"/><path class="uiosvqbkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:3d-glasses"} {...others} />);
}

export default Component;
