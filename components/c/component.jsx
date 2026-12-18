import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r26nxwdry.css';
import '../../css/h/h84r3jcge.css';
import '../../css/r/rrhxzpmqd.css';
import '../../css/t/tvockebyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r26nxwdry"/><path class="h84r3jcge"/><path class="rrhxzpmqd"/><path class="tvockebyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:component"} {...others} />);
}

export default Component;
