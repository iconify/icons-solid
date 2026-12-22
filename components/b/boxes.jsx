import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/ag4w02_mv.css';
import '../../css/o/og1zlvtrn.css';
import '../../css/b/bh60y9b8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ag4w02_mv"/><path class="og1zlvtrn"/><path class="bh60y9b8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:boxes"} {...others} />);
}

export default Component;
