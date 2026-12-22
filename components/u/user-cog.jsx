import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yzxqn8bsb.css';
import '../../css/t/tndv05bal.css';
import '../../css/d/d0tu-rwas.css';
import '../../css/u/ulez4tbfp.css';
import '../../css/d/dh-s3x3tq.css';
import '../../css/g/g5fya3biq.css';
import '../../css/l/l9914uj2j.css';
import '../../css/e/e4vzryb0x.css';
import '../../css/u/u6cvlsd5u.css';
import '../../css/r/rizjebbpa.css';
import '../../css/n/ntjmy2cuc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="yzxqn8bsb"/><path class="tndv05bal"/><path class="d0tu-rwas"/><path class="ulez4tbfp"/><path class="dh-s3x3tq"/><path class="g5fya3biq"/><path class="l9914uj2j"/><path class="e4vzryb0x"/><path class="u6cvlsd5u"/><path class="rizjebbpa"/><path class="ntjmy2cuc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:user-cog"} {...others} />);
}

export default Component;
