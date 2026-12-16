import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/h9gv2zdnd.css';
import '../../css/c/cfcs-yjdb.css';
import '../../css/l/lg-8n1num.css';
import '../../css/e/e_twje2zk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="h9gv2zdnd"/><path class="cfcs-yjdb wm-shine"/><path class="lg-8n1num wm-k"/><path class="e_twje2zk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:panel-left"} {...others} />);
}

export default Component;
