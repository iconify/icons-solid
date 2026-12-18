import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uykwuubdx.css';
import '../../css/s/s0t03ip5j.css';
import '../../css/y/y72eoyb7o.css';
import '../../css/v/vczonf68b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uykwuubdx"/><rect class="s0t03ip5j"/><rect class="y72eoyb7o"/><path class="vczonf68b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:noise-cancelling"} {...others} />);
}

export default Component;
