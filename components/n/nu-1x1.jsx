import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xqveqruim.css';
import '../../css/q/qrfyc6bed.css';
import '../../css/c/c1kcvvb4w.css';
import '../../css/x/xhw8iabej.css';
import '../../css/v/v3canabei.css';
import '../../css/n/nq95cbqdb.css';
import '../../css/a/acu8y_bmt.css';
import '../../css/v/vsc4fobjx.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xqveqruim"/><path class="qrfyc6bed"/><path class="c1kcvvb4w"/><path class="xhw8iabej"/><path class="v3canabei"/><path class="nq95cbqdb"/><circle class="acu8y_bmt"/><path class="vsc4fobjx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nu-1x1"} {...others} />);
}

export default Component;
