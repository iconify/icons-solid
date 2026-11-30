import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x7osj5brc.css';
import '../../css/d/d8ny1wbfx.css';
import '../../css/a/a8cfzgbmq.css';
import '../../css/h/huvkfabzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x7osj5brc"/><path class="d8ny1wbfx"/><path class="a8cfzgbmq"/><path class="huvkfabzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:line-height"} {...others} />);
}

export default Component;
