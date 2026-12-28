import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h08gfxbkn.css';
import '../../css/l/lplh2plug.css';
import '../../css/w/w0yj2qbxr.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/j/jpx2csbwn.css';
import '../../css/f/f5fzrnbjb.css';
import '../../css/s/s41-ctb5u.css';
import '../../css/l/le3ba5bed.css';
import '../../css/o/o_7dgccrl.css';
import '../../css/m/mwjraybat.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="h08gfxbkn"/><path class="lplh2plug"/><path class="w0yj2qbxr"/><g class="nv9qcacyl"><path class="jpx2csbwn"/><path class="f5fzrnbjb"/><path class="s41-ctb5u"/><path class="le3ba5bed"/><path class="o_7dgccrl"/><path class="mwjraybat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:si-4x3"} {...others} />);
}

export default Component;
