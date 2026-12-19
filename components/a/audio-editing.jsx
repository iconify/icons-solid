import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cb-ojxbfl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cb-ojxbfl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:audio-editing"} {...others} />);
}

export default Component;
