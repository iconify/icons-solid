import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hrcmv5rqj.css';
import '../../css/f/f75_p3lgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hrcmv5rqj"/><path class="f75_p3lgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:circuit-thermistor"} {...others} />);
}

export default Component;
