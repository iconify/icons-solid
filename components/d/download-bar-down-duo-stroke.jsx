import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cgtvh035g.css';
import '../../css/e/eg7ppcbbz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cgtvh035g"/><path class="eg7ppcbbz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-bar-down-duo-stroke"} {...others} />);
}

export default Component;
