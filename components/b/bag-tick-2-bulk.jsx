import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c4p-t_b3m.css';
import '../../css/r/r3_gzsbgd.css';
import '../../css/b/bf33elb2c.css';
import '../../css/f/fst75ib6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c4p-t_b3m"/><path class="r3_gzsbgd"/><path class="bf33elb2c"/><path class="fst75ib6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-tick-2-bulk"} {...others} />);
}

export default Component;
