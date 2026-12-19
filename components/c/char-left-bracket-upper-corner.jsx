import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h8ox8746a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h8ox8746a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-left-bracket-upper-corner"} {...others} />);
}

export default Component;
