import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ygnu6ibgb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ygnu6ibgb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:konva-logo-filled"} {...others} />);
}

export default Component;
