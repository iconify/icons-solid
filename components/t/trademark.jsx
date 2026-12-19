import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tppy-3ech.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tppy-3ech"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:trademark"} {...others} />);
}

export default Component;
