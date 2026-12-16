import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r7e075b9i.css';
import '../../css/z/zwhhsrbjj.css';
import '../../css/y/yri1spbid.css';
import '../../css/y/yt5i7ab2q.css';
import '../../css/j/jq-hohasf.css';
import '../../css/l/lke5lnkbs.css';
import '../../css/g/g231qme6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="r7e075b9i wm-k"/><path class="zwhhsrbjj"/><path class="wm-k yri1spbid"/><path class="wm-k yt5i7ab2q"/><path class="jq-hohasf"/><path class="lke5lnkbs wm-s"/><path class="g231qme6n wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:rakhi"} {...others} />);
}

export default Component;
