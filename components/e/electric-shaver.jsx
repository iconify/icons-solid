import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s5-9cx0gp.css';
import '../../css/c/c_yjxtx0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s5-9cx0gp"/><path class="c_yjxtx0o"/><line x1="12" x2="12" y1="12" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:electric-shaver"} {...others} />);
}

export default Component;
