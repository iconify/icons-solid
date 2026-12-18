import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/v/vpop23dbh.css';
import '../../css/o/okpml7bqz.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="vpop23dbh"/><path class="okpml7bqz"/><path class="q7j0vmh9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:warning-square"} {...others} />);
}

export default Component;
