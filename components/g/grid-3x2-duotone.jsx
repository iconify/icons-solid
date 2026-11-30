import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/cvwo9q_mn.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/t/t80c6b0ls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="cvwo9q_mn"/><path class="ae-e09b3w"/><path class="t80c6b0ls"/><path class="irrffbcbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-3x2-duotone"} {...others} />);
}

export default Component;
