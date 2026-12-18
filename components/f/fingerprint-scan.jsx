import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/irs3vib0b.css';
import '../../css/f/ff507t3ui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="irs3vib0b"/><path class="ff507t3ui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fingerprint-scan"} {...others} />);
}

export default Component;
