import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i4zeojk8d.css';
import '../../css/w/wuwp2kb4e.css';
import '../../css/b/b730myb_d.css';
import '../../css/s/s97ms9h2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="i4zeojk8d"/><path class="wm-shine wuwp2kb4e"/><path class="b730myb_d wm-k"/><path class="s97ms9h2o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:speaker"} {...others} />);
}

export default Component;
