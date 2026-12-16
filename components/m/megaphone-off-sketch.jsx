import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qv_9ledfk.css';
import '../../css/o/ofob4kb8v.css';
import '../../css/b/b6ru7fbxi.css';
import '../../css/g/gzeh_v1oc.css';
import '../../css/z/zld0jac3e.css';
import '../../css/h/hj9civlrk.css';
import '../../css/r/r9r414rws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qv_9ledfk"/><path class="ofob4kb8v wm-k"/><path class="b6ru7fbxi wm-a"/><path class="gzeh_v1oc wm-s"/><path class="wm-k zld0jac3e"/><path class="hj9civlrk wm-a"/><path class="r9r414rws wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:megaphone-off-sketch"} {...others} />);
}

export default Component;
