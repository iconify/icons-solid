import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tdln3yb2i.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/v/v5eydpbjl.css';
import '../../css/b/boogmqbwg.css';
import '../../css/p/pljyusweu.css';
import '../../css/z/zumpf1b-o.css';
import '../../css/n/n5cnmibyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tdln3yb2i"/><path class="fqfo3z1lb"/><path class="v5eydpbjl"/></g><path class="boogmqbwg"/><path class="pljyusweu"/><path class="zumpf1b-o"/><path class="n5cnmibyn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-inbox-duotone"} {...others} />);
}

export default Component;
