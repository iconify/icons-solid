import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oa_g57bfw.css';
import '../../css/g/gui99qxhy.css';
import '../../css/w/wrblo2xks.css';
import '../../css/m/mybermpjo.css';
import '../../css/i/ixnzwoj8m.css';
import '../../css/n/nocy1mbql.css';
import '../../css/d/d7zh6bcfh.css';
import '../../css/x/x2ks1rbmg.css';
import '../../css/v/vrbma5bib.css';
import '../../css/n/n_93imn3w.css';
import '../../css/b/bp__2qala.css';
import '../../css/i/igkgncbvg.css';
import '../../css/m/mxf2rwb-c.css';
import '../../css/r/rmfqrib1a.css';
import '../../css/e/eqcxatbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oa_g57bfw wm-shadow"/><path class="gui99qxhy wm-k"/><path class="wm-k wrblo2xks"/><path class="mybermpjo wm-k"/><path class="ixnzwoj8m wm-k"/><path class="nocy1mbql wm-k"/><path class="d7zh6bcfh wm-shine"/><path class="wm-k x2ks1rbmg"/><path class="vrbma5bib wm-k"/><path class="n_93imn3w wm-a"/><path class="bp__2qala wm-a"/><path class="igkgncbvg wm-a"/><path class="mxf2rwb-c wm-a"/><path class="rmfqrib1a wm-a"/><path class="eqcxatbcc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:file-terminal"} {...others} />);
}

export default Component;
