import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-butqops.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/d/da4pueb-l.css';
import '../../css/d/d0355ac2a.css';
import '../../css/f/fzenas9bs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q-butqops"/><g class="n52mgrb1s"><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g><path class="da4pueb-l"/><path class="d0355ac2a"/><path class="fzenas9bs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-search-twotone"} {...others} />);
}

export default Component;
