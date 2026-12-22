import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dnln5zb9u.css';
import '../../css/v/vczr6f9sr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dnln5zb9u"/><path class="vczr6f9sr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:redo"} {...others} />);
}

export default Component;
