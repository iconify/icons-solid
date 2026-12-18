import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/t/ta39h8tvh.css';
import '../../css/s/s7a0sybin.css';
import '../../css/e/e6zv3k_wt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sfuyqj3rc"/><circle class="ta39h8tvh"/><path class="s7a0sybin"/><line x1="13.25" x2="13.25" y1="7.75" y2="11.25"/><path class="e6zv3k_wt"/><line x1="13.25" x2="18.25" y1="14.75" y2="14.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:id-card"} {...others} />);
}

export default Component;
