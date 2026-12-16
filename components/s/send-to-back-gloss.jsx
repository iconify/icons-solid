import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/iml_m9bre.css';
import '../../css/l/l6tabbb8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="iml_m9bre wm-k"/><path class="l6tabbb8t wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:send-to-back-gloss"} {...others} />);
}

export default Component;
