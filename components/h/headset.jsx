import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0d8o7b_i.css';
import '../../css/n/nr9l88v8m.css';
import '../../css/h/h-97k7m5a.css';
import '../../css/i/iagr-0b7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t0d8o7b_i"/><path class="nr9l88v8m"/><path class="h-97k7m5a"/><path class="iagr-0b7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:headset"} {...others} />);
}

export default Component;
