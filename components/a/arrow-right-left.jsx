import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l3fe_2bvk.css';
import '../../css/x/xgj2oabur.css';
import '../../css/n/n8-fr8bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l3fe_2bvk wm-k"/><path class="wm-a xgj2oabur"/><path class="n8-fr8bra wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:arrow-right-left"} {...others} />);
}

export default Component;
