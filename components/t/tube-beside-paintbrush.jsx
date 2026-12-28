import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eblhgxhtf.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="eblhgxhtf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:tube-beside-paintbrush"} {...others} />);
}

export default Component;
