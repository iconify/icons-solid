import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8996ubco.css';
import '../../css/o/opnvwcb_e.css';
import '../../css/q/q9n1-lbqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c8996ubco"/><path class="opnvwcb_e"/><path class="q9n1-lbqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:typescript"} {...others} />);
}

export default Component;
