import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/si_g8ptjq.css';
import '../../css/o/od9n9-b4y.css';
import '../../css/j/j1q-sebha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="si_g8ptjq"/><path class="od9n9-b4y"/><path class="j1q-sebha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:save"} {...others} />);
}

export default Component;
