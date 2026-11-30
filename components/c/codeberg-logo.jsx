import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t7ji-dbaz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t7ji-dbaz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:codeberg-logo"} {...others} />);
}

export default Component;
