import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/ql0detb6m.css';
import '../../css/q/qdxjuibua.css';
import '../../css/l/ltzmm3yev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ql0detb6m"/><path class="qdxjuibua"/><path class="ltzmm3yev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brush-cleaning"} {...others} />);
}

export default Component;
