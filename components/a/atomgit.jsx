import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i672k2w9i.css';

const viewBox = {"width":121,"height":28};
const content = `<path clip-rule="evenodd" class="i672k2w9i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:atomgit"} {...others} />);
}

export default Component;
