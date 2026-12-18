import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b8zwt9lly.css';
import '../../css/o/oy4xfud3b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b8zwt9lly"/><path class="oy4xfud3b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-down-solid"} {...others} />);
}

export default Component;
