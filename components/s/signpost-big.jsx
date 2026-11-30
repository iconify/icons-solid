import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nygjyxbhl.css';
import '../../css/n/nbdyt7bjh.css';
import '../../css/t/tack_ob7q.css';
import '../../css/f/fmma7fifq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nygjyxbhl"/><path class="nbdyt7bjh"/><path class="tack_ob7q"/><path class="fmma7fifq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:signpost-big"} {...others} />);
}

export default Component;
