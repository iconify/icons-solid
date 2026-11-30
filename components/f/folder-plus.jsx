import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h56jmu7-w.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h56jmu7-w"/><path class="xnsvfbbzp"/><path class="a1xqah9ov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-plus"} {...others} />);
}

export default Component;
