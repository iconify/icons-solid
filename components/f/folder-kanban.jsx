import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/o/o9hme7b6q.css';
import '../../css/o/oirlowqoy.css';
import '../../css/q/q6v2wsboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="o9hme7b6q"/><path class="oirlowqoy"/><path class="q6v2wsboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-kanban"} {...others} />);
}

export default Component;
