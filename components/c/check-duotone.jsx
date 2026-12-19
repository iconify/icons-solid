import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/u/uqa3wnbie.css';
import '../../css/e/e8b2f9bpb.css';
import '../../css/r/r0ucq9bxk.css';
import '../../css/i/imtrz9bkr.css';
import '../../css/v/vxb9o_t2g.css';
import '../../css/v/vzjyp28uq.css';
import '../../css/o/oh3hxhb3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ag-1enbvw"/><path class="uqa3wnbie"/><path class="e8b2f9bpb"/><path class="r0ucq9bxk"/></g><path class="imtrz9bkr"/><path class="vxb9o_t2g"/><path class="vzjyp28uq"/><path class="oh3hxhb3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:check-duotone"} {...others} />);
}

export default Component;
