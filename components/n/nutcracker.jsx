import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pdwisz2zb.css';
import '../../css/z/z55fh42wd.css';
import '../../css/s/s0dutlbpe.css';
import '../../css/n/nk69gw_fs.css';
import '../../css/v/vn_gqdcxt.css';
import '../../css/z/zs-fyibgp.css';
import '../../css/r/roa47jbpw.css';
import '../../css/y/y2hjigqzl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="pdwisz2zb wm-shadow"/><path class="z55fh42wd"/><path class="s0dutlbpe"/><path class="nk69gw_fs"/><path class="vn_gqdcxt"/><path class="zs-fyibgp"/><path class="roa47jbpw"/><path class="y2hjigqzl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:nutcracker"} {...others} />);
}

export default Component;
