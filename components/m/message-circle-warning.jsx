import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w3raaguch.css';
import '../../css/m/m9vlrldml.css';
import '../../css/l/lorv-7aka.css';
import '../../css/n/noqi9_9kb.css';
import '../../css/b/byq2vebwb.css';
import '../../css/d/ddz10tbrh.css';
import '../../css/h/hzlc3elmr.css';
import '../../css/a/aulkpus8b.css';
import '../../css/t/t43n13bfc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w3raaguch wm-shadow"/><path class="m9vlrldml wm-k"/><path class="lorv-7aka wm-k"/><path class="noqi9_9kb wm-k"/><path class="byq2vebwb wm-k"/><path class="ddz10tbrh wm-k"/><path class="hzlc3elmr wm-shine"/><path class="aulkpus8b wm-k"/><path class="t43n13bfc wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:message-circle-warning"} {...others} />);
}

export default Component;
