import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w_1ejrb8j.css';
import '../../css/b/box8bhbio.css';
import '../../css/d/dt9u0mbrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w_1ejrb8j"/><path class="box8bhbio"/><path class="dt9u0mbrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-check"} {...others} />);
}

export default Component;
