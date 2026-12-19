import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/t8e4818mu.css';
import '../../css/o/o0smonbzy.css';
import '../../css/k/k1odadc-t.css';
import '../../css/m/mbu0tibkz.css';
import '../../css/v/vg_54_bao.css';
import '../../css/p/p-ey59b5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="t8e4818mu"/><path class="o0smonbzy"/><path class="k1odadc-t"/><path class="mbu0tibkz"/><path class="vg_54_bao"/><path class="p-ey59b5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:broom-twotone"} {...others} />);
}

export default Component;
