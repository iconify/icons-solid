import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/it7212d7q.css';
import '../../css/s/snot24blj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="it7212d7q"/><path class="snot24blj"/><line x1="17.62" x2="19.25" y1="12.04" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:masquerade-mask"} {...others} />);
}

export default Component;
