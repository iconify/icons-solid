import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a7v2xybva.css';
import '../../css/n/nzxea3q4x.css';
import '../../css/b/bvwgj6brg.css';
import '../../css/g/go66g8blf.css';
import '../../css/j/jupaifqnq.css';
import '../../css/p/pr95f4bmj.css';
import '../../css/g/gfzazonwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="a7v2xybva"/><path class="nzxea3q4x"/><path class="bvwgj6brg"/><path class="go66g8blf"/><path class="jupaifqnq"/><path class="pr95f4bmj"/><path class="gfzazonwp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-connect"} {...others} />);
}

export default Component;
