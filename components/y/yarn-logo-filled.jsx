import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/axl_mlb-o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="axl_mlb-o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:yarn-logo-filled"} {...others} />);
}

export default Component;
