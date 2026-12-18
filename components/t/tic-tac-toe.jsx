import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy2g4bc3w.css';
import '../../css/n/n5jerv7mv.css';
import '../../css/b/b162apb4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xy2g4bc3w"/><circle class="n5jerv7mv"/><path class="b162apb4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tic-tac-toe"} {...others} />);
}

export default Component;
