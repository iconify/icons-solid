import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gwrxb03xc.css';
import '../../css/t/trjlk7jcg.css';
import '../../css/r/ropr7qbpb.css';
import '../../css/h/h_hshjbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gwrxb03xc"/><path class="trjlk7jcg"/><path class="ropr7qbpb"/><path class="h_hshjbcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:reply-duotone"} {...others} />);
}

export default Component;
