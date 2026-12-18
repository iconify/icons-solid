import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uf6n-6btr.css';
import '../../css/w/wb_q9u39m.css';
import '../../css/z/z3jvvvbvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uf6n-6btr"/><path class="wb_q9u39m"/><circle class="z3jvvvbvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:garden-shed"} {...others} />);
}

export default Component;
