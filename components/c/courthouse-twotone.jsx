import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/x/x6qq2eboo.css';
import '../../css/w/wnapu8qtb.css';
import '../../css/g/girg_dbof.css';
import '../../css/j/j13r_0flp.css';
import '../../css/d/dnuijfa9t.css';
import '../../css/h/hi63v491g.css';
import '../../css/i/i6rflfb7z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="x6qq2eboo"/><path class="wnapu8qtb"/><path class="girg_dbof"/><path class="j13r_0flp"/><path class="dnuijfa9t"/><path class="hi63v491g"/><path class="i6rflfb7z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:courthouse-twotone"} {...others} />);
}

export default Component;
