import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x-0h52l8w.css';
import '../../css/b/bs3-vevzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x-0h52l8w"/><line x1="16.5" x2="7.5" y1="3.75" y2="20.25"/><path class="bs3-vevzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fraction"} {...others} />);
}

export default Component;
