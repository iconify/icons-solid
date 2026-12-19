import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q7g_n9oob.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q7g_n9oob"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:person-run-prepare"} {...others} />);
}

export default Component;
