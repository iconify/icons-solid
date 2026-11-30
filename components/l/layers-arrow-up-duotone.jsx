import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/audhcpbmt.css';
import '../../css/n/natorxhie.css';
import '../../css/p/pg28r4vlv.css';
import '../../css/h/ha6qyjbyq.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="audhcpbmt"/><path class="natorxhie"/><path class="pg28r4vlv"/><path class="ha6qyjbyq"/><path class="l88jzu0nn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-arrow-up-duotone"} {...others} />);
}

export default Component;
