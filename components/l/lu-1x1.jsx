import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c6e3-5bus.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/g/g8mz2db_z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="c6e3-5bus"/><path class="f8yvg6fch"/><path class="g8mz2db_z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:lu-1x1"} {...others} />);
}

export default Component;
