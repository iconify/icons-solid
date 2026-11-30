import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/q/qi3uulbft.css';
import '../../css/o/oila5ubuu.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/z/zkgvk4bog.css';
import '../../css/u/uh6edkvmm.css';
import '../../css/p/pcm_oppbo.css';
import '../../css/g/glfpqop5h.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/n/nrm8ujpfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGaCCZDe5j" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qi3uulbft"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="oila5ubuu"/></g><path class="lr02_ebwb"/><path class="zkgvk4bog"/><path class="uh6edkvmm"/><path class="pcm_oppbo"/><path class="glfpqop5h"/><g mask="url(#SVGaCCZDe5j)"><path class="sxs-rfblv"/></g><path class="nrm8ujpfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:locate-off-filled"} {...others} />);
}

export default Component;
