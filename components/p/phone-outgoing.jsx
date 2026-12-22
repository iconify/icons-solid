import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eodrg078z.css';
import '../../css/f/fg7u51bho.css';
import '../../css/a/aajouvbar.css';
import '../../css/k/kc_abrb8c.css';
import '../../css/m/mba_gac0d.css';
import '../../css/g/gqbu_8gdg.css';
import '../../css/o/ogrif0bih.css';
import '../../css/l/ldl8tmsiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="eodrg078z"/><path class="fg7u51bho"/><path class="aajouvbar"/><path class="kc_abrb8c"/><path class="mba_gac0d"/><path class="gqbu_8gdg"/><path class="ogrif0bih"/><path class="ldl8tmsiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-outgoing"} {...others} />);
}

export default Component;
