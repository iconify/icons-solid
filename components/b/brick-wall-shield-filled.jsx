import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gzfgnr3ed.css';
import '../../css/u/up2cvrbry.css';
import '../../css/n/nmyivzblb.css';
import '../../css/x/xvbl4kbsq.css';
import '../../css/m/mfltkybfx.css';
import '../../css/g/g3aw6f18y.css';
import '../../css/e/es4j68vta.css';
import '../../css/u/uie3bfjct.css';
import '../../css/x/xu5ev5e_g.css';
import '../../css/q/qykcfsbgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGYP2ILT8X" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gzfgnr3ed"/><path class="up2cvrbry"/><path class="nmyivzblb"/><path class="xvbl4kbsq"/><path class="mfltkybfx"/><path class="g3aw6f18y"/></mask><g mask="url(#SVGYP2ILT8X)"><path class="es4j68vta"/><path class="uie3bfjct"/><path class="xu5ev5e_g"/></g><path class="qykcfsbgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brick-wall-shield-filled"} {...others} />);
}

export default Component;
