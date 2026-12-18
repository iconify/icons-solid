import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6bkfaboy.css';
import '../../css/x/xclrlhwyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="k6bkfaboy"/><path class="xclrlhwyp"/><line x1="3.5" x2="20.5" y1="4.5" y2="4.5"/><line x1="15" x2="20.5" y1="9.5" y2="9.5"/><line x1="15" x2="20.5" y1="14.5" y2="14.5"/><line x1="3.5" x2="20.5" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-wrap-around"} {...others} />);
}

export default Component;
