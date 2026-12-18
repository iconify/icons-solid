import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hsnaqvbxv.css';
import '../../css/j/j05ziqbbn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hsnaqvbxv"/><path class="j05ziqbbn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:airplane-contrast"} {...others} />);
}

export default Component;
