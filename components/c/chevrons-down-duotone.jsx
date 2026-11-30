import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rq_v0zqpj.css';
import '../../css/l/lazwij3sq.css';
import '../../css/w/wlxxx-bfa.css';
import '../../css/z/zq1taq9ds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rq_v0zqpj"/><path class="lazwij3sq"/><path class="wlxxx-bfa"/><path class="zq1taq9ds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-down-duotone"} {...others} />);
}

export default Component;
