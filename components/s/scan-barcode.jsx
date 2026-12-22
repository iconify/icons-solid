import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xqp792g_k.css';
import '../../css/u/u1avwvb8p.css';
import '../../css/h/hlx51kbrx.css';
import '../../css/c/cssjdwkfo.css';
import '../../css/f/ff9fpnb1f.css';
import '../../css/l/ldmvjobea.css';
import '../../css/q/q8k3misns.css';
import '../../css/l/luh24dwuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xqp792g_k"/><path class="u1avwvb8p"/><path class="hlx51kbrx"/><path class="cssjdwkfo"/><path class="ff9fpnb1f"/><path class="ldmvjobea"/><path class="q8k3misns"/><path class="luh24dwuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-barcode"} {...others} />);
}

export default Component;
