import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cc3b-fdfh.css';
import '../../css/g/g1mgpswpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cc3b-fdfh"/><line x1="8.5" x2="8.5" y1="16.5" y2="12.5"/><path class="g1mgpswpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-bar-download"} {...others} />);
}

export default Component;
