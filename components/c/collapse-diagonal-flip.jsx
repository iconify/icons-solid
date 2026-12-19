import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hurwqt2ne.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hurwqt2ne"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:collapse-diagonal-flip"} {...others} />);
}

export default Component;
