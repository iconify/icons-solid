import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/df2m-eb3b.css';
import '../../css/r/rzcskettu.css';
import '../../css/a/aeu09wbhw.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="df2m-eb3b"/><path class="rzcskettu"/><path class="aeu09wbhw"/><path class="h-3eqtbix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-minus"} {...others} />);
}

export default Component;
