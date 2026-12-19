import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cbt_tpbtn.css';
import '../../css/g/gzul9vo4u.css';
import '../../css/f/fqq-bf3jy.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cbt_tpbtn"/><path class="gzul9vo4u"/><path class="fqq-bf3jy"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nebulas-nas-broken"} {...others} />);
}

export default Component;
