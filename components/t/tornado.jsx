import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xek-jvkll.css';
import '../../css/q/q1yyb7t0s.css';
import '../../css/d/d-41wz5hr.css';
import '../../css/x/xi_69vbqc.css';
import '../../css/p/phb78rbcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xek-jvkll"/><path class="q1yyb7t0s"/><path class="d-41wz5hr"/><path class="xi_69vbqc"/><path class="phb78rbcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tornado"} {...others} />);
}

export default Component;
