import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cxf9ylq4f.css';
import '../../css/z/zwai8wbcg.css';
import '../../css/z/zw0sbsb6s.css';
import '../../css/e/edrhn5b6n.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cxf9ylq4f"/><path class="wm-shine zwai8wbcg"/><path class="wm-k zw0sbsb6s"/><path class="edrhn5b6n wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:walkie-talkie"} {...others} />);
}

export default Component;
