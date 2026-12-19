import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/clzrmsb2x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="clzrmsb2x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:folder-plus-corner-tr"} {...others} />);
}

export default Component;
