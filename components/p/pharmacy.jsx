import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5rkq6bou.css';
import '../../css/m/mxo3n_f5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f5rkq6bou"/><path class="mxo3n_f5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pharmacy"} {...others} />);
}

export default Component;
