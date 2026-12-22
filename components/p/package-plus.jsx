import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vbw8-sb1q.css';
import '../../css/w/watzbkd7f.css';
import '../../css/b/bkcsbbcix.css';
import '../../css/o/oqw6esbcc.css';
import '../../css/m/m7bejhkom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vbw8-sb1q"/><path class="watzbkd7f"/><path class="bkcsbbcix"/><path class="oqw6esbcc"/><path class="m7bejhkom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:package-plus"} {...others} />);
}

export default Component;
