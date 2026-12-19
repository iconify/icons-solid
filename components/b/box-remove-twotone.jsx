import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/m/mvuku6hby.css';
import '../../css/m/mucxp1p-y.css';
import '../../css/q/q_9-dqbig.css';
import '../../css/l/ldvyyqy_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="mvuku6hby"/></g><path class="mucxp1p-y"/><path class="q_9-dqbig"/><path class="ldvyyqy_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-remove-twotone"} {...others} />);
}

export default Component;
