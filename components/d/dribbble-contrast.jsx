import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cabl_qbth.css';
import '../../css/l/l5q2_tnoc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cabl_qbth"/><path class="l5q2_tnoc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:dribbble-contrast"} {...others} />);
}

export default Component;
