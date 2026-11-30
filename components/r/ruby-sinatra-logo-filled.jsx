import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s_r9ib8eu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s_r9ib8eu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ruby-sinatra-logo-filled"} {...others} />);
}

export default Component;
