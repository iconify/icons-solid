import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jwwuu7xfg.css';
import '../../css/e/ekn9e6bvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jwwuu7xfg"/><path class="ekn9e6bvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-big-down-dash"} {...others} />);
}

export default Component;
