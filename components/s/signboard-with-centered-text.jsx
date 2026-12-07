import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jjnlgw9uy.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="jjnlgw9uy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:signboard-with-centered-text"} {...others} />);
}

export default Component;
