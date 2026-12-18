import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/d/doj9s1bpw.css';
import '../../css/u/uip49190k.css';
import '../../css/g/g8u14obqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="doj9s1bpw"/><path class="uip49190k"/><path class="g8u14obqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook-text"} {...others} />);
}

export default Component;
