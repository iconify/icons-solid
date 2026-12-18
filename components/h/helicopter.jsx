import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tis7lreot.css';
import '../../css/f/fkyxvmoeb.css';
import '../../css/q/qsxh23bnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tis7lreot"/><path class="fkyxvmoeb"/><path class="qsxh23bnn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:helicopter"} {...others} />);
}

export default Component;
