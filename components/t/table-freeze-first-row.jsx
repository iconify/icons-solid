import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yhu9ory2e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yhu9ory2e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-freeze-first-row"} {...others} />);
}

export default Component;
