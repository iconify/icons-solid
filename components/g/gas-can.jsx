import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aeb65ub7n.css';
import '../../css/e/eg-g4rqkg.css';
import '../../css/d/dzjv-y51x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aeb65ub7n"/><path class="eg-g4rqkg"/><path class="dzjv-y51x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gas-can"} {...others} />);
}

export default Component;
