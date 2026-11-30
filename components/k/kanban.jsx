import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/p/phi6vx91a.css';
import '../../css/q/qp9ekcbus.css';
import '../../css/o/ok8bo3z2a.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="phi6vx91a"/><path class="qp9ekcbus"/><path class="ok8bo3z2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:kanban"} {...others} />);
}

export default Component;
