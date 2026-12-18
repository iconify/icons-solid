import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/b640qrbyg.css';
import '../../css/v/vpop23dbh.css';
import '../../css/o/okpml7bqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="b640qrbyg"/><path class="vpop23dbh"/><path class="okpml7bqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:warning-badge"} {...others} />);
}

export default Component;
