import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mqe3vabbf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mqe3vabbf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sitecore-logo-filled"} {...others} />);
}

export default Component;
