import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/livgkyb3u.css';
import '../../css/v/vfjjivetc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="livgkyb3u"/><path class="vfjjivetc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:whistle"} {...others} />);
}

export default Component;
