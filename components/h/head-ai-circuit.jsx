import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hz2szvgua.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hz2szvgua"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:head-ai-circuit"} {...others} />);
}

export default Component;
