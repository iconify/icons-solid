import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_fp56b5q.css';
import '../../css/e/edjo-zvpd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t_fp56b5q"/><path class="edjo-zvpd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:camera"} {...others} />);
}

export default Component;
