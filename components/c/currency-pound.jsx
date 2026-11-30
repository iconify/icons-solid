import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ic_d6wbru.css';
import '../../css/o/o68ijx-pm.css';
import '../../css/r/rl46tttmu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ic_d6wbru"/><path class="o68ijx-pm"/><path class="rl46tttmu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-pound"} {...others} />);
}

export default Component;
