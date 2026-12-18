import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifgjlnb3c.css';
import '../../css/t/t-bk_fwma.css';
import '../../css/m/mhrdqc5az.css';
import '../../css/l/l5skbk4au.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ifgjlnb3c"/><path class="t-bk_fwma"/><path class="mhrdqc5az"/><path class="l5skbk4au"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hourglass-2"} {...others} />);
}

export default Component;
