import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8oaugbma.css';
import '../../css/z/z-49birlz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y8oaugbma"/><path class="z-49birlz"/><line x1="7.6" x2="11.9" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-style"} {...others} />);
}

export default Component;
