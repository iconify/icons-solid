import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yuta78bfx.css';
import '../../css/k/k8mea6-db.css';
import '../../css/i/ibjaj4lsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="yuta78bfx"/><path class="k8mea6-db"/><path class="ibjaj4lsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:move-up"} {...others} />);
}

export default Component;
