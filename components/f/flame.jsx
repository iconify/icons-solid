import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gxazf4bsz.css';
import '../../css/j/jce6cmb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gxazf4bsz"/><path class="jce6cmb-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flame"} {...others} />);
}

export default Component;
