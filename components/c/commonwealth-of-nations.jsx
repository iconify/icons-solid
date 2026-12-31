import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/k/krgqxf5gg.css';
import '../../css/p/pxgzzvbdz.css';
import '../../css/a/ax_6bx-lt.css';
import '../../css/e/e757zib9m.css';
import '../../css/t/tsyx-kb0x.css';
import '../../css/s/sps2jijyd.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="krgqxf5gg"/><path class="pxgzzvbdz"/><path class="ax_6bx-lt"/><path class="e757zib9m"/><path class="tsyx-kb0x"/><path class="sps2jijyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:commonwealth-of-nations"} {...others} />);
}

export default Component;
