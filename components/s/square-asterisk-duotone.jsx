import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/h7bcztycq.css';
import '../../css/z/zs_bupb3z.css';
import '../../css/o/o176t0_3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="h7bcztycq"/><path class="zs_bupb3z"/><path class="o176t0_3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-asterisk-duotone"} {...others} />);
}

export default Component;
