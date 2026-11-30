import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s1u9s5b9w.css';
import '../../css/v/vaq4ulb2p.css';
import '../../css/u/ukm7072be.css';
import '../../css/q/qswgoe75v.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';
import '../../css/m/mpi9ywcgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGpdxn7cxT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s1u9s5b9w"/><path class="vaq4ulb2p"/></mask><g mask="url(#SVGpdxn7cxT)"><path class="ukm7072be"/></g><path class="qswgoe75v"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/><path class="mpi9ywcgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-plus-filled"} {...others} />);
}

export default Component;
