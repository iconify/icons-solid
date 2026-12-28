import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uqb0-tlrd.css';
import '../../css/x/x8gfh8bsy.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="uqb0-tlrd"/><path class="x8gfh8bsy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:safebucket-dark"} {...others} />);
}

export default Component;
