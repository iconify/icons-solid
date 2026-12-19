import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwz-49kwt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u74wdquhs.css';
import '../../css/b/b9dkwlbid.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dwz-49kwt"/><g class="n52mgrb1s"><path class="u74wdquhs"/><path class="b9dkwlbid"/></g><path class="q6yonubkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove-twotone"} {...others} />);
}

export default Component;
