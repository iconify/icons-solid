import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g4ylxhs_s.css';
import '../../css/r/rnxn9db_o.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/q/q8f-5wbai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g4ylxhs_s"/><path class="rnxn9db_o"/><path class="boz1ay-3b"/><path class="q8f-5wbai"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-audio-duotone"} {...others} />);
}

export default Component;
