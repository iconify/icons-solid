import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiykwnb5l.css';
import '../../css/l/lt-16jn4a.css';
import '../../css/m/m_on_qb2j.css';
import '../../css/r/r5r5gfb8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yiykwnb5l"/><circle class="lt-16jn4a"/><circle class="m_on_qb2j"/><path class="r5r5gfb8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:poison"} {...others} />);
}

export default Component;
