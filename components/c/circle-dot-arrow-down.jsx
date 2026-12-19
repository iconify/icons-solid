import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a3r9_tbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a3r9_tbpm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-dot-arrow-down"} {...others} />);
}

export default Component;
