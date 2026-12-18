import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t7pd-kbpt.css';
import '../../css/c/c_pixwbvu.css';
import '../../css/k/kck8o-cci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t7pd-kbpt"/><path class="c_pixwbvu"/><path class="kck8o-cci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:kettle"} {...others} />);
}

export default Component;
