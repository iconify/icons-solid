import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z68pxab2j.css';
import '../../css/k/klltu8nuk.css';
import '../../css/j/j0c-t_fkn.css';
import '../../css/x/xpstlobzh.css';
import '../../css/m/m7wu6xccj.css';
import '../../css/o/oy80tufmd.css';
import '../../css/r/rigyr2qmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z68pxab2j"/><path class="klltu8nuk"/><path class="j0c-t_fkn"/><path class="xpstlobzh"/><path class="m7wu6xccj"/><path class="oy80tufmd"/><path class="rigyr2qmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-drive-bulk"} {...others} />);
}

export default Component;
