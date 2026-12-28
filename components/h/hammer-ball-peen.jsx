import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u23j1ciae.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u23j1ciae"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:hammer-ball-peen"} {...others} />);
}

export default Component;
