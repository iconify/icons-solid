import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_c-xk44u.css';
import '../../css/t/t8oxy7d5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_c-xk44u"/><line x1="4" x2="14.5" y1="8.5" y2="8.5"/><circle class="t8oxy7d5f"/><line x1="4" x2="4" y1="7" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:post-horn"} {...others} />);
}

export default Component;
