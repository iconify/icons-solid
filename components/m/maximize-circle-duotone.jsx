import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d765t5pew.css';
import '../../css/a/aad6y7bzk.css';
import '../../css/e/efjjo9oux.css';
import '../../css/l/ll9mr_bwz.css';
import '../../css/l/lm4i4ab-n.css';
import '../../css/o/ooqy1lbjy.css';
import '../../css/e/e0tnmxycs.css';
import '../../css/a/a6a449tig.css';
import '../../css/r/rg-_vlbrf.css';
import '../../css/t/t85lnzbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d765t5pew"/><path class="aad6y7bzk"/><path class="efjjo9oux"/><path class="ll9mr_bwz"/></g><path class="lm4i4ab-n"/><path class="ooqy1lbjy"/><path class="e0tnmxycs"/><path class="a6a449tig"/><path class="rg-_vlbrf"/><path class="t85lnzbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-circle-duotone"} {...others} />);
}

export default Component;
