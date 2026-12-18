import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mmjkwvjvj.css';
import '../../css/f/f72dihb5t.css';
import '../../css/d/dp5-r0b-p.css';
import '../../css/s/sh-x-2b5j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mmjkwvjvj"/><path class="f72dihb5t"/><path class="dp5-r0b-p"/><path class="sh-x-2b5j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-vertical-solid"} {...others} />);
}

export default Component;
