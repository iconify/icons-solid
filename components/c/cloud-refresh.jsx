import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t8wr8qtoq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t8wr8qtoq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:cloud-refresh"} {...others} />);
}

export default Component;
