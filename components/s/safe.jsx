import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rtm4w-_gm.css';
import '../../css/j/j61h9objx.css';
import '../../css/n/n5m-obcdr.css';
import '../../css/d/df92lvfkv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rtm4w-_gm"/><path class="j61h9objx"/><path class="n5m-obcdr"/><path class="df92lvfkv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:safe"} {...others} />);
}

export default Component;
