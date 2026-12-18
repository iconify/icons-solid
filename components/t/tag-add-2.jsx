import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oc9a-bclh.css';
import '../../css/z/z76hktkhc.css';
import '../../css/k/kl8erbccn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="oc9a-bclh"/><path class="z76hktkhc"/><path class="kl8erbccn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tag-add-2"} {...others} />);
}

export default Component;
