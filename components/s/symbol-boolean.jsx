import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1_tlernm.css';
import '../../css/d/doqwfbwmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s1_tlernm"/><line x1="12" x2="12" y1="6.5" y2="17.5"/><path class="doqwfbwmt"/><line x1="15.25" x2="18.25" y1="10.5" y2="13.5"/><line x1="18.25" x2="15.25" y1="10.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:symbol-boolean"} {...others} />);
}

export default Component;
