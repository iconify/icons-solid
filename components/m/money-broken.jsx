import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p4dshbd-t.css';
import '../../css/z/zl3lhccdy.css';
import '../../css/c/ci_b5cbli.css';
import '../../css/h/h7wqe9wcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="p4dshbd-t"/><path class="zl3lhccdy"/><path class="ci_b5cbli"/><path class="h7wqe9wcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-broken"} {...others} />);
}

export default Component;
