import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/e/eob0pabfk.css';
import '../../css/w/wa2s52bml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="eob0pabfk wm-k"/><path class="wa2s52bml wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-badge-gloss"} {...others} />);
}

export default Component;
