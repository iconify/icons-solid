import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hxv5-xbia.css';
import '../../css/x/xkv9kccma.css';
import '../../css/q/q8n2elepq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hxv5-xbia"/><path class="xkv9kccma"/><path class="q8n2elepq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kloudkit-workspace"} {...others} />);
}

export default Component;
