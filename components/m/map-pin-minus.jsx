import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t42u7d7oi.css';
import '../../css/d/df3jekbck.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t42u7d7oi"/><path class="df3jekbck"/><path class="h-3eqtbix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-minus"} {...others} />);
}

export default Component;
