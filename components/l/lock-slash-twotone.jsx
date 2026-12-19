import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwsz6v-yn.css';
import '../../css/k/kqazvfb_u.css';
import '../../css/y/yydu3qbdn.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mwsz6v-yn"/><path class="kqazvfb_u"/><path class="yydu3qbdn"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-slash-twotone"} {...others} />);
}

export default Component;
