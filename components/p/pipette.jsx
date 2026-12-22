import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jz49erazr.css';
import '../../css/s/sy30c3bgo.css';
import '../../css/v/vrpc9rb5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jz49erazr"/><path class="sy30c3bgo"/><path class="vrpc9rb5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pipette"} {...others} />);
}

export default Component;
