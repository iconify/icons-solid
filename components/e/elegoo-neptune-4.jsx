import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fzm8kpbrc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fzm8kpbrc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:elegoo-neptune-4"} {...others} />);
}

export default Component;
