import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9lnuw1-z.css';
import '../../css/r/rjg1j3b8x.css';
import '../../css/k/ku2_eacwo.css';
import '../../css/e/e6ph2db_c.css';
import '../../css/q/q01b2w-6k.css';
import '../../css/n/nn7ffubcn.css';
import '../../css/e/e5adg8b5k.css';
import '../../css/h/hct9koyqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9lnuw1-z"/><path class="rjg1j3b8x"/><path class="ku2_eacwo"/><path class="e6ph2db_c"/><path class="q01b2w-6k"/><path class="nn7ffubcn"/><path class="e5adg8b5k"/><path class="hct9koyqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calculator"} {...others} />);
}

export default Component;
