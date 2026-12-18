import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kw43udbqn.css';
import '../../css/p/psdjbt8-c.css';
import '../../css/x/x924p783m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kw43udbqn"/><path class="psdjbt8-c"/><path class="x924p783m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:projector-screen"} {...others} />);
}

export default Component;
