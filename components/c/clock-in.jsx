import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y26ye7b0h.css';
import '../../css/z/z3w2-s_4r.css';
import '../../css/b/b3r_-2bfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y26ye7b0h"/><path class="z3w2-s_4r"/><line x1="2.75" x2="9" y1="12" y2="12"/><path class="b3r_-2bfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clock-in"} {...others} />);
}

export default Component;
