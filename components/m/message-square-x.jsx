import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yngcailry.css';
import '../../css/k/kmf8aebcr.css';
import '../../css/c/cuqbsnb2e.css';
import '../../css/d/dh_wih_nf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yngcailry"/><path class="kmf8aebcr wm-shine"/><path class="cuqbsnb2e wm-k"/><path class="dh_wih_nf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:message-square-x"} {...others} />);
}

export default Component;
