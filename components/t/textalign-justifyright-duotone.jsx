import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lve9hubbw.css';
import '../../css/l/lajzl5bbl.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/a/aorf3qbcf.css';
import '../../css/z/zhb77zvla.css';
import '../../css/h/hkgn6mb6o.css';
import '../../css/s/s6snqwbmn.css';
import '../../css/c/c-06o4wnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lve9hubbw"/><path class="lajzl5bbl"/><path class="p5yhjj79m"/><path class="aorf3qbcf"/></g><path class="zhb77zvla"/><path class="hkgn6mb6o"/><path class="s6snqwbmn"/><path class="c-06o4wnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyright-duotone"} {...others} />);
}

export default Component;
