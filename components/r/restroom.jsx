import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/neomnhd2j.css';
import '../../css/c/cz5j3p1ai.css';
import '../../css/y/yjagaxb7l.css';
import '../../css/s/s2aba_b7h.css';
import '../../css/b/b4ngbubxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="neomnhd2j"/><rect class="cz5j3p1ai"/><path class="yjagaxb7l"/><circle class="s2aba_b7h"/><path class="b4ngbubxg"/><line x1="11.25" x2="11.25" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:restroom"} {...others} />);
}

export default Component;
