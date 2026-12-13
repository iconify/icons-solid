import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/agxv6ubut.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="agxv6ubut"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:ubuntu-solid"} {...others} />);
}

export default Component;
