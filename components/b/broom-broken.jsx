import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/r/r-zvhbc4e.css';
import '../../css/m/madifepsi.css';
import '../../css/k/k1odadc-t.css';
import '../../css/m/mi41zebuh.css';
import '../../css/p/pacsek1is.css';
import '../../css/g/gc5llsfdv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="r-zvhbc4e"/><path class="madifepsi"/><path class="k1odadc-t"/><path class="mi41zebuh"/><path class="pacsek1is"/><path class="gc5llsfdv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:broom-broken"} {...others} />);
}

export default Component;
