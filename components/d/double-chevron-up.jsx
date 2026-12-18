import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ti5sz5blv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ti5sz5blv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-up"} {...others} />);
}

export default Component;
