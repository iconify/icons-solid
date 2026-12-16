import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qevnto7eo.css';
import '../../css/j/jz854fiyx.css';
import '../../css/b/bi569v0ek.css';
import '../../css/f/fe_2iqbtt.css';
import '../../css/s/s40pnrbcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qevnto7eo"/><path class="jz854fiyx wm-shine"/><path class="bi569v0ek wm-k"/><path class="fe_2iqbtt wm-a"/><path class="s40pnrbcy wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:server-crash"} {...others} />);
}

export default Component;
