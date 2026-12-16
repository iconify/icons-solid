import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x3wbxnbgq.css';
import '../../css/w/ws-p50zta.css';
import '../../css/r/r2658qbus.css';
import '../../css/t/trnmc-pki.css';
import '../../css/h/hfv1ezbhn.css';
import '../../css/z/zzno3bb-a.css';
import '../../css/y/yhl2_jb0w.css';
import '../../css/a/ady3p1g-s.css';
import '../../css/f/fh0kjrbrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="x3wbxnbgq"/><path class="wm-s ws-p50zta"/><path class="r2658qbus"/><path class="trnmc-pki wm-shine"/><path class="hfv1ezbhn wm-k"/><path class="wm-a zzno3bb-a"/><path class="wm-s yhl2_jb0w"/><path class="ady3p1g-s"/><path class="fh0kjrbrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mail-search"} {...others} />);
}

export default Component;
