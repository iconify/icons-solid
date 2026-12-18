import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4zmedcfv.css';
import '../../css/b/b36niz7vv.css';
import '../../css/s/s_gqoybhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f4zmedcfv"/><circle class="b36niz7vv"/><path class="s_gqoybhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sleeping-bag"} {...others} />);
}

export default Component;
