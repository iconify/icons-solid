import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/y/ywlqk53zr.css';
import '../../css/h/ho79s7bmw.css';
import '../../css/q/qr2jcdbmj.css';
import '../../css/v/viq-76nfw.css';
import '../../css/e/exesxbc4a.css';
import '../../css/a/a7ub7ybmo.css';
import '../../css/b/b_81_pvjv.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="ywlqk53zr"/><path class="ho79s7bmw"/><circle class="qr2jcdbmj"/><circle class="viq-76nfw"/><circle class="exesxbc4a"/><path class="a7ub7ybmo"/><path class="b_81_pvjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:pk-ba"} {...others} />);
}

export default Component;
