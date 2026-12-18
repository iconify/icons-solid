import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jbyletblp.css';
import '../../css/b/bcrla3iho.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jbyletblp"/><path class="bcrla3iho"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:copy-copied-duo-stroke"} {...others} />);
}

export default Component;
