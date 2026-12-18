import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hedzpvb0v.css';
import '../../css/o/obtflc9ou.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hedzpvb0v"/><path class="obtflc9ou"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:star-duo-solid"} {...others} />);
}

export default Component;
