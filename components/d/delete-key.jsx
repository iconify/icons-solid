import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k_e74-_qk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k_e74-_qk"/><line x1="6.75" x2="11.75" y1="9.5" y2="14.5"/><line x1="11.75" x2="6.75" y1="9.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delete-key"} {...others} />);
}

export default Component;
