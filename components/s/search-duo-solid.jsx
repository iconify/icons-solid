import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c95qabccq.css';
import '../../css/w/w9dbbcbwt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c95qabccq"/><path class="w9dbbcbwt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-duo-solid"} {...others} />);
}

export default Component;
