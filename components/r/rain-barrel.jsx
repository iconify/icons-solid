import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ao4t0vygv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ao4t0vygv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:rain-barrel"} {...others} />);
}

export default Component;
