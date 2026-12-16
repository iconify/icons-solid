import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q5jc31bes.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/i/ib-fh3bvx.css';
import '../../css/g/gl7ddu2vv.css';
import '../../css/c/ckzijpfpn.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n0ikikbwt.css';
import '../../css/u/uvbaep19d.css';
import '../../css/q/q4xarmb8h.css';
import '../../css/g/glgnf6b_z.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGLnBp4daR" class="q5jc31bes"/></defs><g class="t_2lkqbxb"><path class="ib-fh3bvx wm-shadow"/><path class="gl7ddu2vv"/><path class="ckzijpfpn"/><use href="#SVGLnBp4daR" class="d2kvgvbvc"/><path class="n0ikikbwt"/><use href="#SVGLnBp4daR" class="d2kvgvbvc"/><path class="uvbaep19d"/><path class="q4xarmb8h wm-shine"/><path class="glgnf6b_z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:octopus"} {...others} />);
}

export default Component;
