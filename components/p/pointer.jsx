import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r9uu0xl9o.css';
import '../../css/e/es6p2t_wo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r9uu0xl9o"/><path class="es6p2t_wo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pointer"} {...others} />);
}

export default Component;
