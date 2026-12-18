import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/d/dixybqbpj.css';
import '../../css/p/pf6bw-f1k.css';
import '../../css/w/w0mi-ebqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="dixybqbpj"/><path class="pf6bw-f1k"/><path class="w0mi-ebqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-chart-grow"} {...others} />);
}

export default Component;
