import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zg0w87blo.css';
import '../../css/o/oowtj2f-e.css';
import '../../css/g/gkdn2dbmx.css';
import '../../css/g/g6bc60b3l.css';
import '../../css/h/hb_rkmb8v.css';
import '../../css/f/fys3bibiq.css';
import '../../css/g/g-8hkvnfg.css';
import '../../css/t/tss4df_9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zg0w87blo"/><path class="oowtj2f-e"/><path class="gkdn2dbmx"/></g><path class="g6bc60b3l"/><path class="hb_rkmb8v"/><path class="fys3bibiq"/><path class="g-8hkvnfg"/><path class="tss4df_9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pharagraphspacing-duotone"} {...others} />);
}

export default Component;
