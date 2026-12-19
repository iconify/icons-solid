import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/ge6ni4bjk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ge6ni4bjk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:snowflake-3"} {...others} />);
}

export default Component;
