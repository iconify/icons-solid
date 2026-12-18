import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8hvwo12v.css';
import '../../css/c/cx-_gs83r.css';
import '../../css/j/j_ww7_b1e.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l8hvwo12v"/><line x1="12" x2="12" y1="7.5" y2="5"/><circle class="cx-_gs83r"/><circle class="j_ww7_b1e"/><path class="yghwbpbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:robot-settings"} {...others} />);
}

export default Component;
