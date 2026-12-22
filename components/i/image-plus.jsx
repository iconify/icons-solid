import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e1o0sgbhj.css';
import '../../css/d/d_sd5dwwr.css';
import '../../css/q/q8dwh6b2b.css';
import '../../css/j/j_1z7ybop.css';
import '../../css/e/e6-ji36kb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e1o0sgbhj"/><path class="d_sd5dwwr"/><path class="q8dwh6b2b"/><path class="j_1z7ybop"/><path class="e6-ji36kb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:image-plus"} {...others} />);
}

export default Component;
