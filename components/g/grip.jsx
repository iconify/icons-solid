import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aj74tn-2x.css';
import '../../css/o/oemw5ob5t.css';
import '../../css/r/r35up_oaz.css';
import '../../css/g/g3nsp0__z.css';
import '../../css/c/c_x-injqd.css';
import '../../css/h/hhw_88bpm.css';
import '../../css/s/sqa87abkm.css';
import '../../css/g/gmikrpswd.css';
import '../../css/j/j20pjobnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aj74tn-2x"/><path class="oemw5ob5t"/><path class="r35up_oaz"/><path class="g3nsp0__z"/><path class="c_x-injqd"/><path class="hhw_88bpm"/><path class="sqa87abkm"/><path class="gmikrpswd"/><path class="j20pjobnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip"} {...others} />);
}

export default Component;
