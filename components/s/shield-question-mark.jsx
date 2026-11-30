import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i26qmccye.css';
import '../../css/p/pgyhb7bhy.css';
import '../../css/o/o-t_e_bgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i26qmccye"/><path class="pgyhb7bhy"/><path class="o-t_e_bgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-question-mark"} {...others} />);
}

export default Component;
