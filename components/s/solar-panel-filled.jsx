import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xs3in9bbn.css';
import '../../css/x/x6ihk7bhr.css';
import '../../css/k/klp7tfs_l.css';
import '../../css/s/sm4w7pbhc.css';
import '../../css/o/oscdracci.css';
import '../../css/y/yb8-vfpvx.css';
import '../../css/m/m4-93pbsl.css';
import '../../css/f/fa87usbuj.css';
import '../../css/i/i80nvzphb.css';
import '../../css/k/kh40n_bqs.css';
import '../../css/p/pnu1-7bml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgsYkukwI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xs3in9bbn"/><path class="x6ihk7bhr"/></mask><mask id="SVGZONL6WhA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="klp7tfs_l"/></mask><g mask="url(#SVGgsYkukwI)"><path class="sm4w7pbhc"/><path class="oscdracci"/></g><path class="yb8-vfpvx"/><g mask="url(#SVGZONL6WhA)"><path class="m4-93pbsl"/></g><g mask="url(#SVGZONL6WhA)"><path class="fa87usbuj"/></g><path class="i80nvzphb"/><path class="kh40n_bqs"/><path class="pnu1-7bml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:solar-panel-filled"} {...others} />);
}

export default Component;
