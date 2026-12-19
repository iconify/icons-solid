import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nvnbaebno.css';
import '../../css/d/dkrlzubvx.css';
import '../../css/k/k-ja9ji9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nvnbaebno"/><path class="dkrlzubvx"/><path class="k-ja9ji9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-edit-bold"} {...others} />);
}

export default Component;
