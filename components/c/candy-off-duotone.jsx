import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xvhx__b4a.css';
import '../../css/i/isjy8ephd.css';
import '../../css/y/yls1drs-r.css';
import '../../css/v/v6zltr5ec.css';
import '../../css/c/chhrx93cj.css';
import '../../css/o/o4g1s_bqx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/t/tolidqj4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xvhx__b4a"/><path class="isjy8ephd"/><path class="yls1drs-r"/><path class="v6zltr5ec"/><path class="chhrx93cj"/><path class="o4g1s_bqx"/><path class="sxs-rfblv"/><path class="tolidqj4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:candy-off-duotone"} {...others} />);
}

export default Component;
