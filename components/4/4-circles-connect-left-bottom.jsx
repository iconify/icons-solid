import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k-w-00bls.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k-w-00bls"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:4-circles-connect-left-bottom"} {...others} />);
}

export default Component;
