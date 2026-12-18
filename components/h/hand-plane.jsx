import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mml63ab2b.css';
import '../../css/r/rd42m5b0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mml63ab2b"/><path class="rd42m5b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-plane"} {...others} />);
}

export default Component;
