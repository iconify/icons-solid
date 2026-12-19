import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tltbn3n2x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tltbn3n2x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:snowflake-4"} {...others} />);
}

export default Component;
