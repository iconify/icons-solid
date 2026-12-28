import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/id35d7dsk.css';
import '../../css/j/jpo7_pb2a.css';
import '../../css/t/tkvnszbon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="id35d7dsk"/><path class="jpo7_pb2a"/><path class="tkvnszbon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:window-frame"} {...others} />);
}

export default Component;
