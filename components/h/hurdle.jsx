import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/thylmhb6e.css';
import '../../css/p/pg6o9gbuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="thylmhb6e"/><line x1="9" x2="9" y1="5.5" y2="9.5"/><line x1="15" x2="15" y1="5.5" y2="9.5"/><line x1="6" x2="6" y1="9.5" y2="20.5"/><line x1="18" x2="18" y1="9.5" y2="20.5"/><path class="pg6o9gbuw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hurdle"} {...others} />);
}

export default Component;
