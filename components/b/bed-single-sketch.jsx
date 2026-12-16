import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z5f4exbmu.css';
import '../../css/l/l78dqrb4j.css';
import '../../css/k/kb8tr-9ej.css';
import '../../css/f/fl7cjibqx.css';
import '../../css/i/isc7krb0j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="z5f4exbmu"/><path class="l78dqrb4j wm-k"/><path class="kb8tr-9ej wm-a"/><path class="fl7cjibqx wm-k"/><path class="isc7krb0j wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-single-sketch"} {...others} />);
}

export default Component;
