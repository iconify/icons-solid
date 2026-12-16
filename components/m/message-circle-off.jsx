import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nrt2-jb2o.css';
import '../../css/b/b0dzwpbyr.css';
import '../../css/l/lpu2chbdg.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nrt2-jb2o"/><path class="b0dzwpbyr wm-shine"/><path class="lpu2chbdg wm-k"/><path class="qr4ochb5c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:message-circle-off"} {...others} />);
}

export default Component;
