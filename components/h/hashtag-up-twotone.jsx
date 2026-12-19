import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei9h-8byc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fygqze98m.css';
import '../../css/i/i92bqzb6m.css';
import '../../css/v/vir6y2gxb.css';
import '../../css/v/vqlvbr6pv.css';
import '../../css/k/k1s84pb_i.css';
import '../../css/e/edzd0nq7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ei9h-8byc"/><g class="n52mgrb1s"><path class="fygqze98m"/><path class="i92bqzb6m"/></g><g class="n52mgrb1s"><path class="vir6y2gxb"/><path class="vqlvbr6pv"/><path class="k1s84pb_i"/><path class="edzd0nq7a"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-up-twotone"} {...others} />);
}

export default Component;
