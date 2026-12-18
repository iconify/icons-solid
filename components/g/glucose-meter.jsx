import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_esbn90f.css';
import '../../css/u/u8wlsl2lq.css';
import '../../css/s/s-zwv5b5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="l_esbn90f"/><rect class="u8wlsl2lq"/><path class="s-zwv5b5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:glucose-meter"} {...others} />);
}

export default Component;
