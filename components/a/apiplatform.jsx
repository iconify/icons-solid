import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/id3ftxpxs.css';
import '../../css/p/psq3i4bmk.css';
import '../../css/c/c_f25cxih.css';
import '../../css/c/ctq-dkb2u.css';
import '../../css/k/k7tmwkb4m.css';
import '../../css/h/h2i5sdb4v.css';
import '../../css/h/h9g6fqxgm.css';
import '../../css/r/rg65gdchv.css';
import '../../css/l/lqmhhib2r.css';
import '../../css/g/g0ydr7t0o.css';
import '../../css/k/kme4h8bvt.css';
import '../../css/f/f98vv7b9t.css';
import '../../css/j/ji_hnsbmi.css';
import '../../css/u/uop5idbju.css';
import '../../css/n/no75eqmtl.css';
import '../../css/f/f4c_xobop.css';
import '../../css/s/sokhd0b1f.css';
import '../../css/d/dym4l_wpp.css';
import '../../css/v/vbwljlnwp.css';
import '../../css/w/whdc7ebjr.css';
import '../../css/h/ht2-q1bvi.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="id3ftxpxs"/><path class="psq3i4bmk"/><path class="c_f25cxih"/><path class="ctq-dkb2u"/><path class="k7tmwkb4m"/><path class="h2i5sdb4v"/><path class="h9g6fqxgm"/><path class="rg65gdchv"/><path class="lqmhhib2r"/><path class="g0ydr7t0o"/><path class="kme4h8bvt"/><path class="f98vv7b9t"/><path class="ji_hnsbmi"/><path class="uop5idbju"/><path class="no75eqmtl"/><path class="f4c_xobop"/><path class="sokhd0b1f"/><path class="dym4l_wpp"/><path class="vbwljlnwp"/><path class="whdc7ebjr"/><path class="ht2-q1bvi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:apiplatform"} {...others} />);
}

export default Component;
