import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhjydmbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zhjydmbjk"/><line x1="3.5" x2="10.5" y1="3.5" y2="3.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:frame-tool"} {...others} />);
}

export default Component;
