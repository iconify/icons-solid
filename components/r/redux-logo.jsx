import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x0o2wu__g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x0o2wu__g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:redux-logo"} {...others} />);
}

export default Component;
