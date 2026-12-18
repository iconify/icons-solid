import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ni5_h2gqf.css';
import '../../css/t/te-aabcko.css';
import '../../css/s/sdzixob3b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ni5_h2gqf"/><path class="te-aabcko"/><path class="sdzixob3b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bot-duo-stroke"} {...others} />);
}

export default Component;
