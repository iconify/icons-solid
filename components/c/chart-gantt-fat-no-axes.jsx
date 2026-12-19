import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gl0bhcc_q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gl0bhcc_q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-gantt-fat-no-axes"} {...others} />);
}

export default Component;
