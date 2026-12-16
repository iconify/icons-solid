import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k3wldz88a.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t7b4vubfq.css';
import '../../css/q/qjbp3l_df.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k3wldz88a secondary"/><g class="dt0cm9dhy primary"><path class="t7b4vubfq"/><path class="qjbp3l_df"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:line-weight-duo"} {...others} />);
}

export default Component;
