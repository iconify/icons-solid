import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vsmw2qbbk.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/w/w188ghb5w.css';
import '../../css/i/iqagl5bfc.css';
import '../../css/f/fqc6w8b5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOJK4Scyf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vsmw2qbbk"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGOJK4Scyf)"><path class="w188ghb5w"/></g><path class="iqagl5bfc"/><path class="fqc6w8b5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-minus-filled"} {...others} />);
}

export default Component;
