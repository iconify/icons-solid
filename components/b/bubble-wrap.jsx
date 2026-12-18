import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j50sl28ol.css';
import '../../css/p/pyxn5kb2t.css';
import '../../css/a/a7f2abcjc.css';
import '../../css/l/lktylkq7z.css';
import '../../css/h/hsr8babyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j50sl28ol"/><path class="pyxn5kb2t"/><circle class="a7f2abcjc"/><circle class="lktylkq7z"/><circle class="hsr8babyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bubble-wrap"} {...others} />);
}

export default Component;
