import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k66cqubyt.css';
import '../../css/j/juwa_fbnu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="k66cqubyt"/><path class="juwa_fbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-check"} {...others} />);
}

export default Component;
