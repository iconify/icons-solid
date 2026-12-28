import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcchmtdtz.css';
import '../../css/c/c-i89ubht.css';
import '../../css/q/qy90xf_5u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rcchmtdtz"/><path class="c-i89ubht"/><path class="qy90xf_5u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:golf-flag"} {...others} />);
}

export default Component;
