import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ykx9hqbvx.css';
import '../../css/t/t5ozjzbir.css';
import '../../css/x/xu3-qhbzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ykx9hqbvx"/><rect class="t5ozjzbir"/><path class="xu3-qhbzw"/><line x1="6.5" x2="11.5" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:accordion"} {...others} />);
}

export default Component;
