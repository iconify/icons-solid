import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eq4ewifhq.css';
import '../../css/m/mjpna7nib.css';
import '../../css/r/rhj3guobv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="eq4ewifhq"/><path class="mjpna7nib"/><path class="rhj3guobv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:protractor"} {...others} />);
}

export default Component;
