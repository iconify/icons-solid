import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/emom_qziw.css';
import '../../css/g/ghw3uvlev.css';
import '../../css/z/z2nja83ft.css';
import '../../css/t/t79bx8bnq.css';
import '../../css/i/i4g528vrj.css';
import '../../css/h/hfucq-che.css';
import '../../css/t/t77jn60hb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="emom_qziw"/><path class="ghw3uvlev"/><path class="z2nja83ft"/><path class="t79bx8bnq"/></g><path class="i4g528vrj"/><path class="hfucq-che"/><path class="t77jn60hb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kyber-network-knc-duotone"} {...others} />);
}

export default Component;
